import { useCosmosStore } from '../../state/useCosmosStore';
import { useSessionStore } from '../../state/useSessionStore';
import { progressToNextStage, stageFromStardust } from '../../lib/progression/stages';
import { calculateMaturityLevel } from '../../lib/progression/maturityLevel';
import { getStarType } from '../../lib/catalogs/starTypes';
import { useT, useLang, getCatalogName } from '../../lib/i18n';

export function StatusTab() {
  const t = useT();
  const lang = useLang();
  const cs = useCosmosStore(s => s.currentSystem);
  const lifetime = useCosmosStore(s => s.lifetimeStardust);
  const level = useCosmosStore(s => s.maturityLevel);
  const particles = useCosmosStore(s => s.particles);
  const streak = useCosmosStore(s => s.streakDays);
  const totalSessions = useCosmosStore(s => s.totalSessions);
  const totalPerfect = useCosmosStore(s => s.totalPerfectRuns);
  const totalMinutes = useCosmosStore(s => s.totalFocusMinutes);
  const status = useSessionStore(s => s.status);

  const star = getStarType(cs.starType);
  const starName = getCatalogName(lang, 'starType', cs.starType, star.name);
  const stageName = t(`stage.${cs.stage}`);
  const prog = progressToNextStage(cs.stardust, cs.stage);
  const stardustWord = lang === 'ru' ? 'пыли' : 'Stardust';

  return (
    <div className="status-tab">
      <Stat label={t('status.stage')} value={`${cs.stage} · ${stageName}`} />
      <Stat label={t('status.starType')} value={starName} />
      <Bar label={t('status.progress')} current={prog.current} max={prog.needed} pct={prog.pct} suffix={stardustWord} />
      <Stat label={t('status.stardust')} value={String(cs.stardust)} mono />
      <Stat label={t('status.particles')} value={String(particles)} mono />
      <Stat label={t('status.maturity')} value={`${t('shop.lvl')} ${level}`} mono />
      <Stat label={t('status.lifetime')} value={String(lifetime)} mono />
      <hr className="status-divider" />
      <Stat label={t('status.session')} value={t(`session.${status}`)} mono />
      <hr className="status-divider" />
      <Stat label={t('status.streak')} value={`${streak} ${t('status.streakDays')}`} mono />
      <Stat label={t('status.totalSessions')} value={String(totalSessions)} mono />
      <Stat label={t('status.perfectRuns')} value={String(totalPerfect)} mono />
      <Stat label={t('status.focusMinutes')} value={String(totalMinutes)} mono />

      {import.meta.env.DEV && (
        <>
          <hr className="status-divider" />
          <span className="stat-label" style={{ marginTop: 4 }}>{t('status.devTools')}</span>
          <div className="dev-row">
            <button className="btn-pill dev-btn" onClick={() => grantStardust(100)}>+100</button>
            <button className="btn-pill dev-btn" onClick={() => grantStardust(500)}>+500</button>
            <button className="btn-pill dev-btn" onClick={() => grantStardust(5000)}>+5000</button>
            <button className="btn-pill dev-btn" onClick={() => grantParticles(2000)}>+2000 ◇</button>
            <button className="btn-pill dev-btn" onClick={() => resetAll(t('status.confirmReset'))}>{t('status.reset')}</button>
          </div>
        </>
      )}

      <style>{`
        .status-tab { display: flex; flex-direction: column; gap: 10px; }
        .status-divider { border: none; height: 1px; background: var(--border-soft); margin: 8px 0; }
        .stat-row { display: flex; justify-content: space-between; align-items: baseline; padding: 6px 0; }
        .stat-label { font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-tertiary); }
        .stat-value { font-size: 13px; color: var(--text-primary); }
        .stat-value.mono { font-family: var(--font-mono); }
        .bar-row { display: flex; flex-direction: column; gap: 6px; padding: 6px 0; }
        .bar-track { height: 3px; background: rgba(255,255,255,0.08); border-radius: 999px; overflow: hidden; }
        .bar-fill { height: 100%; background: var(--text-primary); border-radius: 999px; transition: width 0.6s ease; }
        .bar-meta { display: flex; justify-content: space-between; font-family: var(--font-mono); font-size: 10px; color: var(--text-tertiary); }
        .dev-row { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
        .dev-btn { padding: 4px 10px; font-size: 10px; }
      `}</style>
    </div>
  );
}

function Stat({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="stat-row">
      <span className="stat-label">{label}</span>
      <span className={`stat-value ${mono ? 'mono' : ''}`}>{value}</span>
    </div>
  );
}

function grantStardust(n: number) {
  useCosmosStore.setState(s => {
    const newSysStardust = s.currentSystem.stardust + n;
    const newLifetime = s.lifetimeStardust + n;
    return {
      currentSystem: {
        ...s.currentSystem,
        stardust: newSysStardust,
        stage: stageFromStardust(newSysStardust),
      },
      lifetimeStardust: newLifetime,
      maturityLevel: calculateMaturityLevel(newLifetime),
    };
  });
}

function grantParticles(n: number) {
  useCosmosStore.setState(s => ({ particles: s.particles + n }));
}

function resetAll(message: string) {
  if (!confirm(message)) return;
  localStorage.removeItem('cosmos-state');
  location.reload();
}

function Bar({ label, current, max, pct, suffix }: { label: string; current: number; max: number; pct: number; suffix: string }) {
  return (
    <div className="bar-row">
      <div className="bar-meta">
        <span className="stat-label">{label}</span>
        <span>{current} / {max} {suffix}</span>
      </div>
      <div className="bar-track">
        <div className="bar-fill" style={{ width: `${Math.max(0, Math.min(100, pct * 100))}%` }} />
      </div>
    </div>
  );
}
