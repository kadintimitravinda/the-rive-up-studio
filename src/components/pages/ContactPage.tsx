import emailjs from '@emailjs/browser';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Linkedin,
  Loader2,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import officialLogo from '../../assets/rive-up-logo-crop.jpg';
import { STUDIO_META } from '../../data/studioData';
import LineGrid from '../ui/LineGrid';
import '../../styles/contact-page.css';

interface ContactPageProps {
  onBackHome: () => void;
}

interface FormState {
  fullName: string;
  email: string;
  company: string;
  website: string;
  service: string;
  budget: string;
  timeline: string;
  details: string;
  consent: boolean;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const CONTACT_EMAIL = STUDIO_META.email;
const LINKEDIN_URL = 'https://www.linkedin.com/in/kadinti-mitravinda-764b74389/';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() || '';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim() || '';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() || '';

const IS_EMAILJS_CONFIGURED =
  EMAILJS_SERVICE_ID.length > 0 &&
  EMAILJS_TEMPLATE_ID.length > 0 &&
  EMAILJS_PUBLIC_KEY.length > 0;

const EASE = [0.22, 1, 0.36, 1] as const;

const SERVICE_OPTIONS = [
  'Logo & Brand Identity',
  'Web Design & Development',
  'Digital Products & UI/UX',
  'Custom Software Solutions',
  'Multiple Services',
  'Something Else',
];

const BUDGET_OPTIONS = [
  'Prefer to discuss',
  'Under $1,500',
  '$1,500 – $5,000',
  '$5,000 – $15,000',
  '$15,000+',
];

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  company: '',
  website: '',
  service: '',
  budget: 'Prefer to discuss',
  timeline: '',
  details: '',
  consent: false,
};

function formatProjectDetails(form: FormState): string {
  const extras: string[] = [];
  if (form.company.trim()) extras.push(`Company / Brand: ${form.company.trim()}`);
  if (form.website.trim()) extras.push(`Website URL: ${form.website.trim()}`);
  if (form.budget.trim()) extras.push(`Budget: ${form.budget.trim()}`);
  if (form.timeline.trim()) extras.push(`Timeline: ${form.timeline.trim()}`);

  if (extras.length === 0) return form.details.trim();
  return `${form.details.trim()}\n\n---\n${extras.join('\n')}`;
}

export function ContactPage({ onBackHome }: ContactPageProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [gotcha, setGotcha] = useState('');
  const [emailCopied, setEmailCopied] = useState(false);
  const [lastSubmittedName, setLastSubmittedName] = useState('');
  const [submitState, setSubmitState] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');
  const [submitError, setSubmitError] = useState('');

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (submitState === 'error') {
      setSubmitState('idle');
      setSubmitError('');
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};

    if (!form.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }

    const emailValue = form.email.trim();
    if (!emailValue) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      next.email = 'Please enter a valid email address.';
    }

    const urlValue = form.website.trim();
    if (urlValue && !/^https?:\/\/.+\..+/.test(urlValue)) {
      next.website = 'Include https:// (e.g. https://yourbrand.com).';
    }

    if (!form.service) {
      next.service = 'Please select what you need help with.';
    }

    if (form.details.trim().length < 15) {
      next.details = 'Please share a few words about your project (min. 15 characters).';
    }

    if (!form.consent) {
      next.consent = 'Please confirm consent so we can reply to your enquiry.';
    }

    return next;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      const input = document.createElement('input');
      input.value = CONTACT_EMAIL;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 2200);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitState === 'submitting') return;

    // Basic spam protection via hidden honeypot
    if (gotcha.trim() !== '') {
      setSubmitState('error');
      setSubmitError('Submission blocked by spam protection. Please try again.');
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState('error');
      setSubmitError('Please review the highlighted fields before continuing.');
      return;
    }

    if (!IS_EMAILJS_CONFIGURED) {
      setSubmitState('error');
      setSubmitError(
        'EmailJS configuration is missing (VITE_EMAILJS_SERVICE_ID / VITE_EMAILJS_TEMPLATE_ID / VITE_EMAILJS_PUBLIC_KEY). Check .env and restart the dev server.'
      );
      return;
    }

    setErrors({});
    setSubmitError('');
    setSubmitState('submitting');

    try {
      const response = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.fullName.trim(),
          from_email: form.email.trim(),
          service: form.service,
          project_details: formatProjectDetails(form),
        },
        {
          publicKey: EMAILJS_PUBLIC_KEY,
        }
      );

      if (response.status >= 200 && response.status < 300) {
        setLastSubmittedName(form.fullName.trim());
        setForm(INITIAL_FORM);
        setGotcha('');
        setSubmitState('success');
      } else {
        setSubmitState('error');
        setSubmitError(
          `EmailJS returned an unexpected status (${response.status}). Please try again.`
        );
      }
    } catch (err) {
      const emailJsErr = err as { text?: string; status?: number };
      const detail = emailJsErr?.text?.trim();
      setSubmitState('error');
      setSubmitError(
        detail
          ? `EmailJS error: ${detail}`
          : 'Could not send your inquiry right now. Please try again.'
      );
    }
  };

  const isBusy = submitState === 'submitting';

  return (
    <div className="cp-page">
      {/* Exact same interactive fine-line architectural square grid */}
      <div className="cp-grid-layer" aria-hidden="true">
        <LineGrid
          cellSize={40}
          lineColor="#1A1A18"
          baseOpacity={0.072}
          activeOpacity={0.14}
          radius={185}
          strength={11.5}
          waveAmplitude={1.15}
        />
      </div>

      <main className="section-inner cp-main">
        <div className="cp-layout">
          {/* LEFT COLUMN — Editorial headline, description, email, LinkedIn */}
          <motion.div
            className="cp-left"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
          >
            <span className="cp-kicker">
              <span className="cp-kicker-dot" aria-hidden="true" />
              <span>LET&apos;S CONNECT</span>
            </span>

            <h1 className="cp-heading">
              Let&apos;s Create
              <br />
              Something
              <br />
              <em className="cp-heading-accent">Unforgettable</em>
            </h1>

            <p className="cp-desc">
              Have an idea, a vision or a brand waiting to stand out? We&apos;d love to
              hear about it. Tell us what you&apos;re building, and let&apos;s turn your
              ideas into something meaningful.
            </p>

            <div className="cp-email-block">
              <div className="cp-email-row">
                <a href={`mailto:${CONTACT_EMAIL}`} className="cp-email-link">
                  {CONTACT_EMAIL}
                </a>
                <button
                  type="button"
                  className="cp-copy-btn"
                  onClick={handleCopyEmail}
                  aria-label={emailCopied ? 'Email copied' : 'Copy email address'}
                  title="Copy email"
                >
                  {emailCopied ? (
                    <Check size={14} strokeWidth={2.4} />
                  ) : (
                    <Copy size={14} strokeWidth={2} />
                  )}
                </button>
                <AnimatePresence>
                  {emailCopied && (
                    <motion.span
                      className="cp-copied-tag"
                      initial={{ opacity: 0, x: -4 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                    >
                      Copied
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
              <p className="cp-email-caption">
                Have a project in mind? Drop us a message anytime.
              </p>
            </div>

            <div className="cp-socials" aria-label="Social links">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cp-social-pill"
                aria-label="Open LinkedIn profile in a new tab"
              >
                <Linkedin size={15} strokeWidth={1.9} aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight size={13} strokeWidth={2.1} aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN — Clean spacious rounded enquiry form (EmailJS only) */}
          <motion.div
            className="cp-right"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7, ease: EASE }}
          >
            <div className="cp-form-card">
              <AnimatePresence mode="wait">
                {submitState === 'success' ? (
                  <motion.div
                    key="emailjs-success"
                    className="cp-status-panel"
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    <span className="cp-status-badge">
                      <Check size={14} strokeWidth={2.4} aria-hidden="true" />
                      <span>Inquiry Sent</span>
                    </span>

                    <h2 className="cp-status-title">
                      {lastSubmittedName
                        ? `Thank you, ${lastSubmittedName}.`
                        : 'Thank you.'}
                    </h2>

                    <p className="cp-status-text">
                      Your inquiry has been sent successfully. Thank you for reaching out.
                      We&apos;ll get back to you soon.
                    </p>

                    <div className="cp-status-secondary">
                      <button
                        type="button"
                        className="cp-secondary-btn"
                        onClick={() => setSubmitState('idle')}
                      >
                        <span>Send Another Enquiry</span>
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="enquiry-form"
                    className="cp-form"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Hidden honeypot field for basic spam protection */}
                    <div className="cp-honeypot" aria-hidden="true">
                      <label htmlFor="cp-gotcha">Leave this field empty</label>
                      <input
                        id="cp-gotcha"
                        name="_gotcha"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={gotcha}
                        onChange={(e) => setGotcha(e.target.value)}
                      />
                    </div>

                    {submitState === 'error' && submitError && (
                      <div className="cp-form-alert" role="alert">
                        <AlertCircle size={16} strokeWidth={2} aria-hidden="true" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="cp-field">
                      <label htmlFor="cp-name" className="cp-label">
                        Full Name <span className="cp-req">*</span>
                      </label>
                      <input
                        id="cp-name"
                        type="text"
                        disabled={isBusy}
                        className={`cp-input ${errors.fullName ? 'has-error' : ''}`}
                        placeholder="Your full name"
                        value={form.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                      />
                      {errors.fullName && (
                        <span className="cp-error">{errors.fullName}</span>
                      )}
                    </div>

                    <div className="cp-field">
                      <label htmlFor="cp-email" className="cp-label">
                        Email Address <span className="cp-req">*</span>
                      </label>
                      <input
                        id="cp-email"
                        type="email"
                        disabled={isBusy}
                        className={`cp-input ${errors.email ? 'has-error' : ''}`}
                        placeholder="you@brand.com"
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                      />
                      {errors.email && (
                        <span className="cp-error">{errors.email}</span>
                      )}
                    </div>

                    <div className="cp-row-2">
                      <div className="cp-field">
                        <label htmlFor="cp-company" className="cp-label">
                          Company / Brand Name
                        </label>
                        <input
                          id="cp-company"
                          type="text"
                          disabled={isBusy}
                          className="cp-input"
                          placeholder="Optional"
                          value={form.company}
                          onChange={(e) => updateField('company', e.target.value)}
                        />
                      </div>

                      <div className="cp-field">
                        <label htmlFor="cp-website" className="cp-label">
                          Website URL
                        </label>
                        <input
                          id="cp-website"
                          type="url"
                          disabled={isBusy}
                          className={`cp-input ${errors.website ? 'has-error' : ''}`}
                          placeholder="https:// (optional)"
                          value={form.website}
                          onChange={(e) => updateField('website', e.target.value)}
                          aria-invalid={Boolean(errors.website)}
                        />
                        {errors.website && (
                          <span className="cp-error">{errors.website}</span>
                        )}
                      </div>
                    </div>

                    <div className="cp-row-2">
                      <div className="cp-field">
                        <label htmlFor="cp-service" className="cp-label">
                          What do you need help with? <span className="cp-req">*</span>
                        </label>
                        <select
                          id="cp-service"
                          disabled={isBusy}
                          className={`cp-select ${errors.service ? 'has-error' : ''}`}
                          value={form.service}
                          onChange={(e) => updateField('service', e.target.value)}
                          aria-invalid={Boolean(errors.service)}
                        >
                          <option value="">Select a service...</option>
                          {SERVICE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        {errors.service && (
                          <span className="cp-error">{errors.service}</span>
                        )}
                      </div>

                      <div className="cp-field">
                        <label htmlFor="cp-budget" className="cp-label">
                          Project Budget
                        </label>
                        <select
                          id="cp-budget"
                          disabled={isBusy}
                          className="cp-select"
                          value={form.budget}
                          onChange={(e) => updateField('budget', e.target.value)}
                        >
                          {BUDGET_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="cp-field">
                      <label htmlFor="cp-timeline" className="cp-label">
                        Project Timeline
                      </label>
                      <input
                        id="cp-timeline"
                        type="text"
                        disabled={isBusy}
                        className="cp-input"
                        placeholder="e.g. 4–6 weeks, Q2 launch (optional)"
                        value={form.timeline}
                        onChange={(e) => updateField('timeline', e.target.value)}
                      />
                    </div>

                    <div className="cp-field">
                      <label htmlFor="cp-details" className="cp-label">
                        Tell us about your project <span className="cp-req">*</span>
                      </label>
                      <textarea
                        id="cp-details"
                        disabled={isBusy}
                        className={`cp-textarea ${errors.details ? 'has-error' : ''}`}
                        placeholder="Share what you're building, goals, references or key deliverables..."
                        rows={5}
                        value={form.details}
                        onChange={(e) => updateField('details', e.target.value)}
                        aria-invalid={Boolean(errors.details)}
                      />
                      {errors.details && (
                        <span className="cp-error">{errors.details}</span>
                      )}
                    </div>

                    <div className="cp-field">
                      <label className="cp-consent">
                        <input
                          type="checkbox"
                          disabled={isBusy}
                          checked={form.consent}
                          onChange={(e) => updateField('consent', e.target.checked)}
                        />
                        <span>
                          I consent to The Rive Up Studio using these details solely to
                          respond to my project enquiry. <span className="cp-req">*</span>
                        </span>
                      </label>
                      {errors.consent && (
                        <span className="cp-error">{errors.consent}</span>
                      )}
                    </div>

                    <button type="submit" disabled={isBusy} className="cp-submit-btn">
                      <span>{isBusy ? 'Sending...' : 'Send Project Enquiry'}</span>
                      <span className="cp-submit-icon" aria-hidden="true">
                        {isBusy ? (
                          <Loader2 size={16} strokeWidth={2.2} className="cp-spinner" />
                        ) : (
                          <ArrowUpRight size={16} strokeWidth={2.2} />
                        )}
                      </span>
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Minimal Contact Page Footer */}
      <footer className="cp-footer">
        <div className="section-inner cp-footer-inner">
          <div className="cp-footer-brand">
            <img
              src={officialLogo}
              alt="THE RIVE UP STUDIO"
              className="cp-footer-logo"
              draggable={false}
            />
            <span className="cp-footer-name">THE RIVE UP STUDIO</span>
          </div>

          <div className="cp-footer-links">
            <a href={`mailto:${CONTACT_EMAIL}`} className="cp-footer-link">
              {CONTACT_EMAIL}
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cp-footer-link"
            >
              LinkedIn ↗
            </a>
          </div>

          <button type="button" className="cp-back-home" onClick={onBackHome}>
            <ArrowLeft size={14} strokeWidth={2.1} aria-hidden="true" />
            <span>Back to Home</span>
          </button>
        </div>
      </footer>
    </div>
  );
}

export default ContactPage;
