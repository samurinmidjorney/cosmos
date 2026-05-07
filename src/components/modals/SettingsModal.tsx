import { useEffect, useState } from 'react';
import { Modal } from './Modal';
import { useCosmosStore } from '../../state/useCosmosStore';
import { useT } from '../../lib/i18n';
import { clearAllGalaxies } from '../../lib/storage/indexedDB';

interface Props { open: boolean; onClose: () => void; }

type NotifState = 'unsupported' | 'default' | 'granted' | 'denied';

function notifState(): NotifState {
  if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
  return Notification.permission as NotifState;
}

export function SettingsModal({ open, onClose }: Props) {
  const t = useT();
  const lang = useCosmosStore(s => s.language);
  const setLang = useCosmosStore(s => s.setLanguage);
  const reducedPref = useCosmosStore(s => s.reducedMotionPreference);
  const setReducedPref = useCosmosStore(s => s.setReducedMotionPreference);
  const auto3DRotate = useCosmosStore(s => s.auto3DRotate);
  const setAuto3DRotate = useCosmosStore(s => s.setAuto3DRotate);
  const autoStartBreak = useCosmosStore(s => s.autoStartBreak);
  const setAutoStartBreak = useCosmosStore(s => s.setAutoStartBreak);
  const uiClicksEnabled = useCosmosStore(s => s.uiClicksEnabled);
  const setUiClicksEnabled = useCosmosStore(s => s.setUiClicksEnabled);
  const notifEnabled = useCosmosStore(s => s.notificationsEnabled);
  const setNotifEnabled = useCosmosStore(s => s.setNotificationsEnabled);
  const resetAllProgress = useCosmosStore(s => s.resetAllProgress);

  const [notif, setNotif] = useState<NotifState>(notifState());
  useEffect(() => { if (open) setNotif(notifState()); }, [open]);

  const requestNotif = async () => {
    if (notif === 'unsupported' || notif === 'denied') return;
    try {
      const result = await Notification.requestPermission();
      setNotif(result as NotifState);
      setNotifEnabled(result === 'granted');
    } catch {}
  };

  const onResetArchive = async () => {
    if (!confirm(t('settings.reset.archive.confirm'))) return;
    await clearAllGalaxies();
  };

  const onResetAll = async () => {
    if (!confirm(t('settings.reset.all.confirm'))) return;
    await clearAllGalaxies();
    resetAllProgress();
  };

  return (
    <Modal open={open} title={t('settings.title')} onClose={onClose}>
      <div className="settings-content">
        <Group title={t('settings.preferences')}>
          <Row label={t('settings.language')}>
            <Segmented
              value={lang}
              options={[{ id: 'en', label: 'EN' }, { id: 'ru', label: 'RU' }]}
              onChange={v => setLang(v as 'en' | 'ru')}
            />
          </Row>
          <Row label={t('settings.reducedMotion')}>
            <Segmented
              value={reducedPref}
              options={[
                { id: 'auto', label: t('settings.reducedMotion.auto') },
                { id: 'on', label: t('settings.reducedMotion.on') },
                { id: 'off', label: t('settings.reducedMotion.off') },
              ]}
              onChange={v => setReducedPref(v as 'auto' | 'on' | 'off')}
            />
          </Row>
          <Row label={t('settings.auto3DRotate')}>
            <Toggle value={auto3DRotate} onChange={setAuto3DRotate} />
          </Row>
          <Row label={t('settings.autoStartBreak')}>
            <Toggle value={autoStartBreak} onChange={setAutoStartBreak} />
          </Row>
          <Row label={t('settings.uiClicks')}>
            <Toggle value={uiClicksEnabled} onChange={setUiClicksEnabled} />
          </Row>
          <Row label={t('settings.notifications')} desc={t('settings.notifications.desc')}>
            {notif === 'unsupported' ? (
              <span className="settings-status">{t('settings.notifications.unsupported')}</span>
            ) : notif === 'granted' ? (
              <Toggle value={notifEnabled} onChange={setNotifEnabled} />
            ) : notif === 'denied' ? (
              <span className="settings-status">{t('settings.notifications.denied')}</span>
            ) : (
              <button className="btn-pill settings-action" onClick={requestNotif}>
                {t('settings.notifications.enable')}
              </button>
            )}
          </Row>
        </Group>

        <Group title={t('settings.danger')} danger>
          <Row label={t('settings.reset.archive')} desc={t('settings.reset.archive.desc')}>
            <button className="btn-pill settings-action danger" onClick={onResetArchive}>
              {t('settings.reset.archive.btn')}
            </button>
          </Row>
          <Row label={t('settings.reset.all')} desc={t('settings.reset.all.desc')}>
            <button className="btn-pill settings-action danger" onClick={onResetAll}>
              {t('settings.reset.all.btn')}
            </button>
          </Row>
        </Group>
      </div>

      <style>{`
        .settings-content { display: flex; flex-direction: column; gap: 32px; }
        .settings-group { display: flex; flex-direction: column; gap: 8px; }
        .settings-group-title {
          font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase;
          color: var(--text-tertiary);
        }
        .settings-group.danger .settings-group-title { color: var(--accent-flare); }
        .settings-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 16px 0;
        }
        .settings-row-text { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
        .settings-row-label { font-size: 13px; color: var(--text-primary); }
        .settings-row-desc { font-size: 11px; color: var(--text-tertiary); line-height: 1.5; }
        .settings-row-control { flex-shrink: 0; }
        .settings-status { font-family: var(--font-mono); font-size: 10px; color: var(--text-tertiary); letter-spacing: 0.06em; text-transform: uppercase; }
        .settings-action { font-size: 11px; }
        .settings-action.danger { border-color: var(--accent-flare); color: var(--accent-flare); }
        .settings-action.danger:hover { background: rgba(255, 102, 68, 0.1); border-color: var(--accent-flare); }

        .seg {
          display: inline-flex;
          gap: 4px;
          padding: 4px;
          background: rgba(255,255,255,0.04);
          border: 1px solid var(--border-soft);
          border-radius: var(--radius-pill);
        }
        .seg-btn {
          padding: 8px 16px;
          background: transparent;
          border: none;
          border-radius: var(--radius-pill);
          color: var(--text-secondary);
          font-size: 11px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          transition: background 0.2s, color 0.2s;
        }
        .seg-btn[data-active="true"] {
          background: rgba(255,255,255,0.1);
          color: var(--text-primary);
        }

        .toggle {
          width: 40px;
          height: 24px;
          border-radius: 999px;
          background: rgba(255,255,255,0.08);
          border: 1px solid var(--border-soft);
          position: relative;
          cursor: pointer;
          transition: background 0.2s, border-color 0.2s;
        }
        .toggle[data-on="true"] {
          background: rgba(255,255,255,0.25);
          border-color: var(--border-medium);
        }
        .toggle::after {
          content: '';
          position: absolute;
          top: 3px; left: 3px;
          width: 16px; height: 16px;
          border-radius: 999px;
          background: var(--text-primary);
          transition: transform 0.2s;
        }
        .toggle[data-on="true"]::after { transform: translateX(16px); }
      `}</style>
    </Modal>
  );
}

function Group({ title, danger, children }: { title: string; danger?: boolean; children: React.ReactNode }) {
  return (
    <div className={`settings-group ${danger ? 'danger' : ''}`}>
      <div className="settings-group-title">{title}</div>
      {children}
    </div>
  );
}

function Row({ label, desc, children }: { label: string; desc?: string; children: React.ReactNode }) {
  return (
    <div className="settings-row">
      <div className="settings-row-text">
        <span className="settings-row-label">{label}</span>
        {desc && <span className="settings-row-desc">{desc}</span>}
      </div>
      <div className="settings-row-control">{children}</div>
    </div>
  );
}

function Segmented({ value, options, onChange }: { value: string; options: { id: string; label: string }[]; onChange: (v: string) => void }) {
  return (
    <div className="seg">
      {options.map(o => (
        <button
          key={o.id}
          className="seg-btn"
          data-active={value === o.id}
          onClick={() => onChange(o.id)}
        >{o.label}</button>
      ))}
    </div>
  );
}

function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      className="toggle"
      data-on={value}
      onClick={() => onChange(!value)}
      aria-pressed={value}
    />
  );
}
