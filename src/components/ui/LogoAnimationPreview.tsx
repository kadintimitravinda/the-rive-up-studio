import { ArrowLeft, Eye, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { LogoAnimation } from './LogoAnimation';
import '../../styles/logo-animation.css';

type PreviewMode = 'stage' | 'intro' | 'navbar';

export function LogoAnimationPreview() {
  const [mode, setMode] = useState<PreviewMode>('stage');
  const [speed, setSpeed] = useState<1 | 0.5>(1);
  const [showGuides, setShowGuides] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [introOpen, setIntroOpen] = useState(false);

  const handleReplay = () => {
    setReplayKey((prev) => prev + 1);
    if (mode === 'intro') {
      setIntroOpen(true);
    }
  };

  const handleModeChange = (next: PreviewMode) => {
    setMode(next);
    setReplayKey((prev) => prev + 1);
    setIntroOpen(next === 'intro');
  };

  return (
    <main className="logo-preview-page" aria-label="Logo Animation Preview">
      <header className="logo-preview-header">
        <div className="logo-preview-title-group">
          <span className="logo-preview-kicker">Identity Motion Study</span>
          <h1 className="logo-preview-title">THE RIVE UP STUDIO — Logo Animation</h1>
        </div>

        <a href="/" className="logo-preview-back">
          <ArrowLeft size={14} strokeWidth={2} aria-hidden="true" />
          <span>Back to Website</span>
        </a>
      </header>

      <div className="logo-preview-center">
        {mode === 'stage' && (
          <>
            <LogoAnimation
              variant="stage"
              size={340}
              speed={speed}
              replayKey={replayKey}
              showGuides={showGuides}
            />
            <p className="logo-preview-hint">
              Source: untouched official logo image · Masked into 8 non-overlapping layers
            </p>
          </>
        )}

        {mode === 'navbar' && (
          <>
            <div className="logo-preview-navmock">
              <LogoAnimation
                variant="navbar"
                size={52}
                href="#preview"
                ariaLabel="Hover preview of navbar logo"
              />
              <div className="logo-preview-navlinks">
                <span>Work</span>
                <span>Services</span>
                <span>About</span>
                <span>Process</span>
                <span>Contact</span>
              </div>
            </div>
            <p className="logo-preview-hint">
              Hover over the left navbar logo to preview the subtle Blue→Cyan / Orange→Yellow register sheen
            </p>
          </>
        )}

        {mode === 'intro' && !introOpen && (
          <>
            <LogoAnimation
              variant="stage"
              size={280}
              speed={speed}
              replayKey={replayKey}
            />
            <button
              type="button"
              className="logo-ctrl-btn logo-ctrl-btn--primary"
              onClick={() => {
                setReplayKey((prev) => prev + 1);
                setIntroOpen(true);
              }}
            >
              <RotateCcw size={13} strokeWidth={2.2} aria-hidden="true" />
              <span>Play Fullscreen Intro Overlay</span>
            </button>
          </>
        )}
      </div>

      {mode === 'intro' && (
        <LogoAnimation
          variant="intro"
          size={300}
          speed={speed}
          replayKey={replayKey}
          isOpen={introOpen}
          onComplete={() => setIntroOpen(false)}
        />
      )}

      <footer className="logo-preview-controls">
        <div className="logo-control-group">
          <button
            type="button"
            className="logo-ctrl-btn logo-ctrl-btn--primary"
            onClick={handleReplay}
          >
            <RotateCcw size={13} strokeWidth={2.2} aria-hidden="true" />
            <span>Replay</span>
          </button>

          <button
            type="button"
            className={`logo-ctrl-btn ${mode === 'stage' ? 'is-active' : ''}`}
            onClick={() => handleModeChange('stage')}
          >
            Stage Reveal
          </button>
          <button
            type="button"
            className={`logo-ctrl-btn ${mode === 'intro' ? 'is-active' : ''}`}
            onClick={() => handleModeChange('intro')}
          >
            Intro Overlay
          </button>
          <button
            type="button"
            className={`logo-ctrl-btn ${mode === 'navbar' ? 'is-active' : ''}`}
            onClick={() => handleModeChange('navbar')}
          >
            Navbar Hover
          </button>

          <button
            type="button"
            className={`logo-ctrl-btn ${speed === 0.5 ? 'is-active' : ''}`}
            onClick={() => {
              setSpeed((prev) => (prev === 1 ? 0.5 : 1));
              setReplayKey((prev) => prev + 1);
            }}
          >
            {speed === 0.5 ? '0.5× Slow' : '1× Speed'}
          </button>

          {mode === 'stage' && (
            <button
              type="button"
              className={`logo-ctrl-btn ${showGuides ? 'is-active' : ''}`}
              onClick={() => setShowGuides((prev) => !prev)}
            >
              <Eye size={13} strokeWidth={2} aria-hidden="true" />
              <span>Mask Guides</span>
            </button>
          )}
        </div>

        <div className="logo-preview-swatches" aria-label="Logo identity colors">
          <span className="logo-preview-swatch">
            <i style={{ backgroundColor: '#0755D6' }} />#0755D6
          </span>
          <span className="logo-preview-swatch">
            <i style={{ backgroundColor: '#08B9E9' }} />#08B9E9
          </span>
          <span className="logo-preview-swatch">
            <i style={{ backgroundColor: '#F0440B' }} />#F0440B
          </span>
          <span className="logo-preview-swatch">
            <i style={{ backgroundColor: '#FFB20A' }} />#FFB20A
          </span>
        </div>
      </footer>
    </main>
  );
}
