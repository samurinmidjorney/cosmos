import { Modal } from './Modal';
import { Send } from 'lucide-react';
import { useT } from '../../lib/i18n';

interface Props { open: boolean; onClose: () => void; }

export function AboutModal({ open, onClose }: Props) {
  const t = useT();
  return (
    <Modal open={open} title={t('about.title')} onClose={onClose}>
      <div className="about-content">
        <p className="about-tagline">{t('about.tagline')}</p>

        <div className="about-meta">
          <Row label={t('about.version')} value="0.1.0" />
          <Row label={t('about.builtWith')} value="React · Zustand · Tone.js · SVG" />
          <Row label={t('about.data')} value={t('about.dataValue')} />
        </div>

        <div className="about-author">
          <span className="about-section-label">{t('about.madeBy')}</span>
          <a
            className="about-link"
            href="https://t.me/samurin_talk"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Send size={16} />
            <span>t.me/samurin_talk</span>
          </a>
          <p className="about-author-note">{t('about.authorNote')}</p>
        </div>

        <div className="about-credits">
          <span className="about-section-label">{t('about.credits')}</span>
          <p className="about-credits-text">
            {t('about.creditsText')}{' '}
            <a href="https://www.solarsystemscope.com/textures/" target="_blank" rel="noopener noreferrer" className="about-credits-link">
              solarsystemscope.com/textures
            </a>
          </p>
        </div>
      </div>

      <style>{`
        .about-content { display: flex; flex-direction: column; gap: 24px; }
        .about-tagline {
          font-size: 14px; line-height: 1.6; color: var(--text-secondary);
          margin: 0;
        }
        .about-meta {
          display: flex; flex-direction: column; gap: 0;
          border: 1px solid var(--border-soft);
          border-radius: var(--radius-md);
          padding: 4px 14px;
        }
        .about-row {
          display: flex; justify-content: space-between; align-items: baseline; gap: 16px;
          padding: 10px 0;
          border-bottom: 1px solid var(--border-soft);
        }
        .about-row:last-child { border-bottom: none; }
        .about-row-label {
          font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-tertiary);
          flex-shrink: 0;
        }
        .about-row-value {
          font-size: 13px; color: var(--text-primary); text-align: right;
        }

        .about-author { display: flex; flex-direction: column; gap: 8px; }
        .about-section-label {
          font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-tertiary);
        }
        .about-link {
          display: inline-flex; align-items: center; gap: 10px;
          padding: 12px 16px;
          border: 1px solid var(--border-medium);
          border-radius: var(--radius-pill);
          color: var(--text-primary);
          text-decoration: none;
          font-size: 14px;
          letter-spacing: 0.02em;
          transition: all 0.2s;
          width: fit-content;
        }
        .about-link:hover {
          background: rgba(255,255,255,0.05);
          border-color: var(--border-strong);
        }
        .about-author-note {
          font-size: 12px; color: var(--text-tertiary); margin: 0; line-height: 1.5;
        }

        .about-credits { display: flex; flex-direction: column; gap: 6px; padding-top: 4px; border-top: 1px solid var(--border-soft); }
        .about-credits-text { font-size: 11px; color: var(--text-tertiary); margin: 0; line-height: 1.5; }
        .about-credits-link { color: var(--text-secondary); text-decoration: underline; text-decoration-color: var(--border-medium); text-underline-offset: 2px; }
        .about-credits-link:hover { color: var(--text-primary); }
      `}</style>
    </Modal>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="about-row">
      <span className="about-row-label">{label}</span>
      <span className="about-row-value">{value}</span>
    </div>
  );
}
