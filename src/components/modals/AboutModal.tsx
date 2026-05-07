import { Modal } from './Modal';
import { Send } from 'lucide-react';
import { useT } from '../../lib/i18n';

interface Props { open: boolean; onClose: () => void; }

export function AboutModal({ open, onClose }: Props) {
  const t = useT();
  return (
    <Modal open={open} title={t('about.title')} onClose={onClose}>
      <div className="about-content">
        <header className="about-head">
          <div className="about-meta-row">
            <span className="about-kicker">{t('about.kicker')}</span>
            <span className="about-version">v0.1.0</span>
          </div>
          <p className="about-tagline">{t('about.tagline')}</p>
        </header>

        <section className="about-block">
          <span className="about-label">{t('about.madeBy')}</span>
          <span className="about-author-name">{t('about.authorName')}</span>
        </section>

        <section className="about-channel">
          <div className="about-channel-text">
            <span className="about-label">{t('about.channel')}</span>
            <span className="about-channel-desc">{t('about.channelDesc')}</span>
          </div>
          <a
            className="about-link"
            href="https://t.me/samurin_talk"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Send size={16} />
            <span>t.me/samurin_talk</span>
          </a>
        </section>

        <footer className="about-credits">
          {t('about.creditsText')}{' '}
          <a
            href="https://www.solarsystemscope.com/textures/"
            target="_blank"
            rel="noopener noreferrer"
            className="about-credits-link"
          >
            solarsystemscope.com/textures
          </a>
        </footer>
      </div>

      <style>{`
        .about-content {
          display: flex;
          flex-direction: column;
          gap: 40px;
        }

        .about-head {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .about-meta-row {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 16px;
        }
        .about-kicker {
          font-size: 12px;
          color: var(--text-tertiary);
          letter-spacing: 0.02em;
        }
        .about-version {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--text-tertiary);
          letter-spacing: 0.04em;
        }
        .about-tagline {
          font-size: 18px;
          line-height: 1.5;
          font-weight: 400;
          color: var(--text-primary);
          margin: 0;
          max-width: 44ch;
          letter-spacing: -0.005em;
        }

        .about-block {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .about-label {
          font-size: 10px;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--text-tertiary);
        }
        .about-author-name {
          font-size: 18px;
          font-weight: 500;
          color: var(--text-primary);
          letter-spacing: -0.005em;
        }

        .about-channel {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          gap: 16px 32px;
          align-items: center;
        }
        .about-channel-text {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .about-channel-desc {
          font-size: 16px;
          font-weight: 400;
          color: var(--text-primary);
          line-height: 1.4;
          letter-spacing: -0.005em;
        }

        .about-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 16px 24px;
          background: var(--text-primary);
          border: 1px solid var(--text-primary);
          border-radius: var(--radius-pill);
          color: var(--bg-primary);
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          letter-spacing: 0.02em;
          transition: opacity 0.2s;
          white-space: nowrap;
        }
        .about-link:hover { opacity: 0.85; }

        .about-credits {
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.04em;
          color: var(--text-tertiary);
          line-height: 1.6;
        }
        .about-credits-link {
          color: var(--text-secondary);
          text-decoration: underline;
          text-decoration-color: var(--border-medium);
          text-underline-offset: 2px;
          transition: color 0.2s;
        }
        .about-credits-link:hover { color: var(--text-primary); }

        @media (max-width: 540px) {
          .about-channel {
            grid-template-columns: 1fr;
            gap: 16px;
          }
        }
      `}</style>
    </Modal>
  );
}
