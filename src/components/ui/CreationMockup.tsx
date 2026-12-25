import type { CreationId } from '../../data/creationsData';
import './CreationMockup.css';

interface CreationMockupProps {
  id: CreationId;
  variant?: 'card' | 'detail';
}

export function CreationMockup({ id, variant = 'card' }: CreationMockupProps) {
  const wrapClass = `cm-root cm-root--${id} ${variant === 'detail' ? 'is-detail' : ''}`;

  if (id === 'fity') {
    return (
      <div className={wrapClass} aria-hidden="true">
        {/* Dual titanium smartphones — Fity fitness app */}
        <div className="cm-phone cm-phone--back cm-fity-p1">
          <div className="cm-phone-screen cm-fity-screen">
            <div className="cm-island" />
            <div className="cm-fity-top">
              <span className="cm-fity-brand">FITY</span>
              <span className="cm-fity-dot" />
            </div>
            <div className="cm-fity-ring-wrap">
              <svg viewBox="0 0 100 100" className="cm-fity-ring">
                <circle cx="50" cy="50" r="38" stroke="rgba(255,255,255,0.1)" strokeWidth="8" fill="none" />
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  stroke="#2CE59B"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray="192 240"
                  strokeLinecap="round"
                  transform="rotate(-90 50 50)"
                />
              </svg>
              <div className="cm-fity-ring-label">
                <strong>TODAY</strong>
                <span>GOAL</span>
              </div>
            </div>
            <div className="cm-fity-bars">
              <i style={{ height: '42%' }} />
              <i style={{ height: '68%' }} />
              <i style={{ height: '55%' }} />
              <i className="is-hot" style={{ height: '90%' }} />
              <i style={{ height: '62%' }} />
              <i style={{ height: '78%' }} />
              <i style={{ height: '48%' }} />
            </div>
          </div>
        </div>

        <div className="cm-phone cm-phone--front cm-fity-p2">
          <div className="cm-phone-screen cm-fity-screen">
            <div className="cm-island" />
            <div className="cm-fity-session-head">
              <span>LIVE RUN</span>
              <i />
            </div>
            <div className="cm-fity-timer">24:18</div>
            <div className="cm-fity-wave">
              <svg viewBox="0 0 160 44" preserveAspectRatio="none">
                <path
                  d="M0 30 Q 18 14, 34 26 T 70 18 T 106 24 T 138 10 T 160 18"
                  fill="none"
                  stroke="#2CE59B"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="cm-fity-metrics">
              <div>
                <b />
                <span />
              </div>
              <div>
                <b />
                <span />
              </div>
            </div>
            <div className="cm-fity-cta">PAUSE</div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'sellzy') {
    return (
      <div className={wrapClass} aria-hidden="true">
        <div className="cm-browser cm-sellzy-browser">
          <div className="cm-browser-bar">
            <div className="cm-dots"><span /><span /><span /></div>
            <div className="cm-url">sellzy.shop</div>
            <div />
          </div>
          <div className="cm-sellzy-body">
            <div className="cm-sellzy-nav">
              <strong>SELLZY</strong>
              <div className="cm-sellzy-links"><i /><i /><i /></div>
              <span className="cm-sellzy-bag" />
            </div>
            <div className="cm-sellzy-hero">
              <div className="cm-sellzy-copy">
                <span className="cm-sellzy-kicker">NEW DROP</span>
                <div className="cm-sellzy-h1">FORM &amp;<br />MOTION</div>
                <span className="cm-sellzy-btn">SHOP NOW</span>
              </div>
              <div className="cm-sellzy-visual">
                <div className="cm-sellzy-arch" />
                <div className="cm-sellzy-tag" />
              </div>
            </div>
            <div className="cm-sellzy-row">
              <div className="cm-sellzy-card"><i style={{ background: '#F0440B' }} /><span /></div>
              <div className="cm-sellzy-card"><i style={{ background: '#141414' }} /><span /></div>
              <div className="cm-sellzy-card"><i style={{ background: '#C9B9A6' }} /><span /></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'ai-video') {
    return (
      <div className={wrapClass} aria-hidden="true">
        <div className="cm-browser cm-aiv-browser">
          <div className="cm-browser-bar is-dark">
            <div className="cm-dots"><span /><span /><span /></div>
            <div className="cm-url is-dark">studio.video</div>
            <div />
          </div>
          <div className="cm-aiv-body">
            <div className="cm-aiv-top">
              <div className="cm-aiv-prompt">
                <span className="cm-aiv-spark" />
                <span className="cm-aiv-prompt-text">Describe your next scene...</span>
                <span className="cm-aiv-gen">GENERATE</span>
              </div>
            </div>
            <div className="cm-aiv-stage">
              <div className="cm-aiv-play-orb" />
              <div className="cm-aiv-grad-beam" />
              <span className="cm-aiv-badge">16:9 · HD</span>
            </div>
            <div className="cm-aiv-timeline">
              <div className="cm-aiv-clip cm-aiv-clip--1" />
              <div className="cm-aiv-clip cm-aiv-clip--2" />
              <div className="cm-aiv-clip cm-aiv-clip--3" />
              <span className="cm-aiv-playhead" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'doclyn') {
    return (
      <div className={wrapClass} aria-hidden="true">
        <div className="cm-phone cm-phone--back cm-doc-p1">
          <div className="cm-phone-screen cm-doc-screen">
            <div className="cm-island" />
            <div className="cm-doc-head">
              <strong>DOCLYN</strong>
              <span className="cm-doc-status" />
            </div>
            <div className="cm-doc-search" />
            <div className="cm-doc-card">
              <i className="cm-doc-avatar" style={{ background: '#0D9488' }} />
              <div className="cm-doc-lines"><b /><span /></div>
            </div>
            <div className="cm-doc-card">
              <i className="cm-doc-avatar" style={{ background: '#0755D6' }} />
              <div className="cm-doc-lines"><b /><span /></div>
            </div>
            <div className="cm-doc-slots">
              <span>09:30</span>
              <span className="is-picked">11:00</span>
              <span>14:15</span>
            </div>
          </div>
        </div>

        <div className="cm-phone cm-phone--front cm-doc-p2">
          <div className="cm-phone-screen cm-doc-video-screen">
            <div className="cm-island is-light" />
            <div className="cm-doc-call-bg">
              <div className="cm-doc-caller-ring" />
              <span className="cm-doc-live-pill">● CONNECTED</span>
            </div>
            <div className="cm-doc-pip" />
            <div className="cm-doc-controls">
              <span />
              <span />
              <span className="is-end" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'multivendor-dashboard') {
    return (
      <div className={wrapClass} aria-hidden="true">
        <div className="cm-desktop">
          <div className="cm-browser-bar is-dark">
            <div className="cm-dots"><span /><span /><span /></div>
            <div className="cm-url is-dark">admin.marketplace</div>
            <div />
          </div>
          <div className="cm-dash">
            <aside className="cm-dash-side">
              <span className="cm-dash-brand" />
              <i className="is-on" />
              <i />
              <i />
              <i />
              <i />
            </aside>
            <div className="cm-dash-body">
              <div className="cm-dash-top">
                <b className="cm-dash-title" />
                <div className="cm-dash-pills">
                  <span style={{ background: '#FFB20A' }} />
                  <span style={{ background: 'rgba(255,255,255,0.16)' }} />
                </div>
              </div>
              <div className="cm-dash-kpis">
                <div><i style={{ background: '#FFB20A' }} /><b /><span /></div>
                <div><i style={{ background: '#08B9E9' }} /><b /><span /></div>
                <div><i style={{ background: '#F0440B' }} /><b /><span /></div>
              </div>
              <div className="cm-dash-chart">
                <svg viewBox="0 0 280 78" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="cmDashGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#08B9E9" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#08B9E9" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <line x1="0" y1="26" x2="280" y2="26" stroke="rgba(255,255,255,0.06)" />
                  <line x1="0" y1="52" x2="280" y2="52" stroke="rgba(255,255,255,0.06)" />
                  <path
                    d="M0 64 C 34 52, 58 28, 96 36 C 134 44, 158 14, 200 22 C 232 28, 256 10, 280 14 L 280 78 L 0 78 Z"
                    fill="url(#cmDashGrad)"
                  />
                  <path
                    d="M0 64 C 34 52, 58 28, 96 36 C 134 44, 158 14, 200 22 C 232 28, 256 10, 280 14"
                    fill="none"
                    stroke="#08B9E9"
                    strokeWidth="2.4"
                  />
                  <circle cx="200" cy="22" r="4" fill="#FFB20A" stroke="#111318" strokeWidth="1.5" />
                </svg>
              </div>
              <div className="cm-dash-table">
                <div><i style={{ background: '#2CE59B' }} /><span /><b style={{ width: '68%', background: '#08B9E9' }} /></div>
                <div><i style={{ background: '#FFB20A' }} /><span /><b style={{ width: '48%', background: '#FFB20A' }} /></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // mental-health
  return (
    <div className={wrapClass} aria-hidden="true">
      <div className="cm-browser cm-mh-browser">
        <div className="cm-browser-bar">
          <div className="cm-dots"><span /><span /><span /></div>
          <div className="cm-url">calmspace.care</div>
          <div />
        </div>
        <div className="cm-mh-body">
          <div className="cm-mh-nav">
            <strong>QUIET</strong>
            <div className="cm-mh-links"><i /><i /></div>
            <span className="cm-mh-dot" />
          </div>
          <div className="cm-mh-hero">
            <span className="cm-mh-eyebrow">MINDFUL CARE</span>
            <div className="cm-mh-h1">Space to<br /><em>breathe</em></div>
            <div className="cm-mh-orb" />
            <span className="cm-mh-btn">BEGIN SESSION</span>
          </div>
          <div className="cm-mh-pills">
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreationMockup;
