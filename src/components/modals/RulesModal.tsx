import { Modal } from './Modal';
import { useT } from '../../lib/i18n';

interface Props { open: boolean; onClose: () => void; }

export function RulesModal({ open, onClose }: Props) {
  const t = useT();
  return (
    <Modal open={open} title={t('rules.title')} onClose={onClose}>
      <div className="rules-content">
        <Section title={t('rules.idea')}>
          <p>{t('rules.ideaText')}</p>
        </Section>

        <Section title={t('rules.timer')}>
          <p>{t('rules.timerText')}</p>
        </Section>

        <Section title={t('rules.resources')}>
          <ul>
            <li>{t('rules.res.stardust')}</li>
            <li>{t('rules.res.particles')}</li>
          </ul>
        </Section>

        <Section title={t('rules.stars')}>
          <p>{t('rules.starsText1')}</p>
          <p>{t('rules.starsText2')}</p>
        </Section>

        <Section title={t('rules.missions')}>
          <p>{t('rules.missionsText')}</p>
        </Section>

        <Section title={t('rules.privacy')}>
          <p>{t('rules.privacyText')}</p>
        </Section>
      </div>

      <style>{`
        .rules-content { display: flex; flex-direction: column; gap: 20px; font-size: 13px; line-height: 1.6; color: var(--text-secondary); }
        .rules-content ul { margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 6px; }
        .rules-content p { margin: 0 0 8px; }
        .rules-content p:last-child { margin-bottom: 0; }
      `}</style>
    </Modal>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rules-section">
      <h3>{title}</h3>
      {children}
      <style>{`
        .rules-section h3 {
          font-size: 11px; font-weight: 500; letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--text-tertiary); margin-bottom: 8px;
          padding-bottom: 6px; border-bottom: 1px solid var(--border-soft);
        }
      `}</style>
    </section>
  );
}
