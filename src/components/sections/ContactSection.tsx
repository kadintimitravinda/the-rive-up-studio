import emailjs from '@emailjs/browser';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Linkedin,
  Loader2,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { STUDIO_META } from '../../data/studioData';
import '../../styles/contact.css';

const CONTACT_EMAIL = STUDIO_META.email;
const LINKEDIN_URL = 'https://www.linkedin.com/in/kadinti-mitravinda-764b74389/';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() || '';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim() || '';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() || '';

const IS_EMAILJS_CONFIGURED =
  EMAILJS_SERVICE_ID.length > 0 &&
  EMAILJS_TEMPLATE_ID.length > 0 &&
  EMAILJS_PUBLIC_KEY.length > 0;

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('Brand Identity & Systems');
  const [message, setMessage] = useState('');
  /** Honeypot spam trap — hidden from real users */
  const [gotcha, setGotcha] = useState('');

  const [lastSubmittedName, setLastSubmittedName] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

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
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'submitting') return;

    // Basic spam protection via hidden honeypot
    if (gotcha.trim() !== '') {
      setStatus('error');
      setErrorMsg('Submission blocked by spam protection. Please try again.');
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setStatus('error');
      setErrorMsg('Please enter your name.');
      return;
    }

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (!service.trim()) {
      setStatus('error');
      setErrorMsg('Please select a service.');
      return;
    }

    if (trimmedMessage.length < 10) {
      setStatus('error');
      setErrorMsg('Please share a short note about your project (at least 10 characters).');
      return;
    }

    if (!IS_EMAILJS_CONFIGURED) {
      setStatus('error');
      setErrorMsg(
        'Email delivery configuration is missing. Please add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in .env and restart the dev server.'
      );
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    try {
      const response = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: trimmedName,
          from_email: trimmedEmail,
          service,
          project_details: trimmedMessage,
        },
        {
          publicKey: EMAILJS_PUBLIC_KEY,
        }
      );

      if (response.status >= 200 && response.status < 300) {
        setLastSubmittedName(trimmedName);
        setName('');
        setEmail('');
        setService('Brand Identity & Systems');
        setMessage('');
        setGotcha('');
        setStatus('success');
      } else {
        setStatus('error');
        setErrorMsg(
          `Unable to send your inquiry right now (status ${response.status}). Please try again.`
        );
      }
    } catch (err) {
      const emailJsErr = err as { text?: string; status?: number };
      const detail = emailJsErr?.text?.trim();
      setStatus('error');
      setErrorMsg(
        detail
          ? `Could not send your inquiry: ${detail}. Please try again or email ${CONTACT_EMAIL} directly.`
          : `Could not send your inquiry right now. Please try again or email ${CONTACT_EMAIL} directly.`
      );
    }
  };

  return (
    <section id="contact" className="contact-section" aria-label="Contact">
      <div className="section-inner contact-grid">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-pill contact-pill">
            <span
              className="section-pill-dot"
              style={{ backgroundColor: 'var(--orange)' }}
            />
            Contact
          </span>

          <h2 className="contact-title">
            Let&apos;s <em>Create</em>
          </h2>

          <p className="contact-lead">
            Bring a clear brief or an early idea. We&apos;ll help shape the identity,
            packaging, and campaign visuals around it.
          </p>

          <div className="contact-email-row">
            <div className="contact-email-pill">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="contact-email-anchor"
                aria-label={`Send email to ${CONTACT_EMAIL}`}
              >
                {CONTACT_EMAIL}
              </a>
              <button
                type="button"
                className="contact-copy-icon-btn"
                onClick={handleCopyEmail}
                aria-label={copied ? 'Email copied' : `Copy ${CONTACT_EMAIL}`}
                title={copied ? 'Copied' : 'Copy email'}
              >
                {copied ? (
                  <Check size={15} color="#08B9E9" aria-hidden="true" />
                ) : (
                  <Copy size={15} aria-hidden="true" />
                )}
              </button>
            </div>
            {copied && <span className="contact-copied">Copied</span>}
          </div>

          <div className="contact-meta">
            <div>
              <span className="contact-meta-label">Response Time</span>
              <span className="contact-meta-val">{STUDIO_META.responseTime}</span>
            </div>

            <div>
              <span className="contact-meta-label">Connect</span>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-linkedin-link"
                aria-label="Open LinkedIn profile in a new tab"
              >
                <Linkedin size={15} strokeWidth={1.9} aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight size={13} strokeWidth={2.1} aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="contact-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ delay: 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {status === 'success' ? (
            <div className="form-success" role="status" aria-live="polite">
              <span className="section-pill contact-pill" style={{ alignSelf: 'flex-start' }}>
                <span
                  className="section-pill-dot"
                  style={{ backgroundColor: 'var(--cyan)' }}
                />
                Inquiry Sent
              </span>
              <h3 className="form-success-title">
                {lastSubmittedName ? `Thank you, ${lastSubmittedName}.` : 'Thank you.'}
              </h3>
              <p style={{ color: 'var(--ink-light-muted)', lineHeight: 1.6 }}>
                Your inquiry has been sent successfully. Thank you for reaching out.
                We&apos;ll get back to you soon.
              </p>
              <button
                type="button"
                className="form-reset-btn"
                onClick={() => setStatus('idle')}
              >
                Send another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              {/* Hidden honeypot field for basic spam protection */}
              <div className="form-honeypot" aria-hidden="true">
                <label htmlFor="contact-gotcha">Leave this field empty</label>
                <input
                  id="contact-gotcha"
                  name="_gotcha"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={gotcha}
                  onChange={(e) => setGotcha(e.target.value)}
                />
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    disabled={status === 'submitting'}
                    className="form-input"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    disabled={status === 'submitting'}
                    className="form-input"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-service" className="form-label">
                  Service
                </label>
                <select
                  id="contact-service"
                  disabled={status === 'submitting'}
                  className="form-select"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                >
                  <option>Brand Identity &amp; Systems</option>
                  <option>Art Direction &amp; Campaign Visuals</option>
                  <option>Packaging &amp; Print Design</option>
                  <option>Digital Brand Touchpoints</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Project Details
                </label>
                <textarea
                  id="contact-message"
                  required
                  disabled={status === 'submitting'}
                  className="form-textarea"
                  placeholder="Share goals, timeline, and scope..."
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (status === 'error') setStatus('idle');
                  }}
                />
              </div>

              {status === 'error' && errorMsg && (
                <div className="form-error-box" role="alert">
                  <div className="form-error-row">
                    <AlertCircle size={15} strokeWidth={2} aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="pill-action pill-action--white form-submit"
              >
                <span>{status === 'submitting' ? 'Sending...' : 'Send Inquiry'}</span>
                <span className="pill-action-icon" aria-hidden="true">
                  {status === 'submitting' ? (
                    <Loader2 size={16} strokeWidth={2.2} className="form-spinner" />
                  ) : (
                    <ArrowUpRight size={16} strokeWidth={2.2} />
                  )}
                </span>
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
