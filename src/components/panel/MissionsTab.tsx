import { useEffect } from 'react';
import { useCosmosStore } from '../../state/useCosmosStore';
import { Section } from './Section';
import { ACHIEVEMENTS } from '../../lib/catalogs/achievements';
import { Mission } from '../../lib/catalogs/missions';
import { useT, useLang, getMissionText, getCatalogName, getCatalogDesc } from '../../lib/i18n';

export function MissionsTab() {
  const t = useT();
  const lang = useLang();
  const daily = useCosmosStore(s => s.dailyMissions);
  const weekly = useCosmosStore(s => s.weeklyMissions);
  const monthly = useCosmosStore(s => s.monthlyMissions);
  const claim = useCosmosStore(s => s.claimMission);
  const achievements = useCosmosStore(s => s.unlockedAchievements);
  const ensureFresh = useCosmosStore(s => s.ensureMissionsFresh);

  useEffect(() => {
    ensureFresh();
    const i = setInterval(ensureFresh, 60_000);
    return () => clearInterval(i);
  }, [ensureFresh]);

  return (
    <div className="missions-tab">
      <Section title={t('missions.daily')} description={t('missions.daily.desc')}>
        {daily.map(m => <MissionCard key={m.id} m={m} t={t} lang={lang} onClaim={() => claim(m.id, 'daily')} />)}
      </Section>
      <Section title={t('missions.weekly')} description={t('missions.weekly.desc')}>
        {weekly.map(m => <MissionCard key={m.id} m={m} t={t} lang={lang} onClaim={() => claim(m.id, 'weekly')} />)}
      </Section>
      <Section title={t('missions.monthly')} description={t('missions.monthly.desc')}>
        {monthly.map(m => <MissionCard key={m.id} m={m} t={t} lang={lang} onClaim={() => claim(m.id, 'monthly')} />)}
      </Section>
      <Section
        title={t('missions.achievements')}
        description={`${achievements.length} / ${ACHIEVEMENTS.length}`}
        collapsible
        defaultCollapsed
      >
        {ACHIEVEMENTS.map(a => (
          <div key={a.id} className={`ach-row ${achievements.includes(a.id) ? 'unlocked' : ''}`}>
            <span className="ach-text">{getCatalogName(lang, 'achievement', a.id, a.text)}</span>
            <span className="ach-desc">{getCatalogDesc(lang, 'achievement', a.id, a.description)}</span>
          </div>
        ))}
      </Section>

      <style>{`
        .ach-row { display: flex; flex-direction: column; padding: 8px 10px; border: 1px solid var(--border-soft); border-radius: var(--radius-md); opacity: 0.55; }
        .ach-row.unlocked { opacity: 1; border-color: var(--border-medium); background: rgba(255,255,255,0.02); }
        .ach-text { font-size: 12px; color: var(--text-primary); }
        .ach-desc { font-size: 10px; color: var(--text-tertiary); margin-top: 2px; }
      `}</style>
    </div>
  );
}

function MissionCard({ m, onClaim, t, lang }: { m: Mission; onClaim: () => void; t: (k: string) => string; lang: 'en' | 'ru' }) {
  const pct = Math.min(100, (m.progress / m.target) * 100);
  const text = getMissionText(lang, m.id, m.text);
  return (
    <div className={`mission-card ${m.completed ? 'completed' : ''} ${m.claimed ? 'claimed' : ''}`}>
      <div className="mission-text">{text}</div>
      <div className="mission-bar">
        <div className="mission-bar-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="mission-meta">
        <span>{m.progress} / {m.target}</span>
        <span className="mission-reward">◇ {m.reward}</span>
        {m.completed && !m.claimed && (
          <button className="btn-pill mission-claim" onClick={onClaim}>{t('missions.claim')}</button>
        )}
        {m.claimed && <span className="mission-claimed">{t('missions.claimed')}</span>}
      </div>
      <style>{`
        .mission-card {
          padding: 10px 12px;
          border: 1px solid var(--border-soft);
          border-radius: var(--radius-md);
          background: rgba(255,255,255,0.015);
          display: flex; flex-direction: column; gap: 8px;
        }
        .mission-card.completed { border-color: var(--border-medium); }
        .mission-card.claimed { opacity: 0.55; }
        .mission-text { font-size: 12px; color: var(--text-primary); line-height: 1.3; }
        .mission-bar { height: 2px; background: rgba(255,255,255,0.06); border-radius: 999px; overflow: hidden; }
        .mission-bar-fill { height: 100%; background: var(--text-primary); transition: width 0.4s; }
        .mission-meta { display: flex; align-items: center; gap: 8px; font-family: var(--font-mono); font-size: 10px; color: var(--text-tertiary); }
        .mission-reward { margin-left: auto; color: var(--text-secondary); }
        .mission-claim { padding: 4px 10px; font-size: 10px; }
        .mission-claimed { color: var(--text-tertiary); }
      `}</style>
    </div>
  );
}
