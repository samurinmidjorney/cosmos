import { useState, useMemo } from 'react';
import { useCosmosStore } from '../../state/useCosmosStore';
import { GRAVITATIONAL } from '../../lib/catalogs/gravitational';
import { ORBITAL } from '../../lib/catalogs/orbital';
import { PHENOMENA } from '../../lib/catalogs/phenomena';
import { BACKGROUNDS } from '../../lib/catalogs/backgrounds';
import { STAR_TYPES, StarTypeId } from '../../lib/catalogs/starTypes';
import { useT, useLang, getCatalogName, getCatalogDesc } from '../../lib/i18n';
import { playPurchaseSound } from '../../lib/soundscape/effects';

type Cat = 'gravitational' | 'orbital' | 'phenomena' | 'background' | 'star';

export function ShopTab() {
  const [cat, setCat] = useState<Cat>('gravitational');
  const t = useT();
  const lang = useLang();
  const particles = useCosmosStore(s => s.particles);
  const ownedGravitational = useCosmosStore(s => s.ownedGravitational);
  const ownedOrbital = useCosmosStore(s => s.ownedOrbital);
  const ownedPhenomena = useCosmosStore(s => s.ownedPhenomena);
  const ownedBackgrounds = useCosmosStore(s => s.ownedBackgrounds);
  const unlockedStarTypes = useCosmosStore(s => s.unlockedStarTypes);
  const activeBg = useCosmosStore(s => s.activeBackground);
  const activeStar = useCosmosStore(s => s.activeStarType);
  const level = useCosmosStore(s => s.maturityLevel);
  const owned = {
    gravitational: ownedGravitational,
    orbital: ownedOrbital,
    phenomena: ownedPhenomena,
    backgrounds: ownedBackgrounds,
    starTypes: unlockedStarTypes,
    activeBg, activeStar, level,
  };
  const buyG = useCosmosStore(s => s.buyGravitational);
  const buyO = useCosmosStore(s => s.buyOrbital);
  const buyP = useCosmosStore(s => s.buyPhenomenon);
  const buyB = useCosmosStore(s => s.buyBackground);
  const setBg = useCosmosStore(s => s.setActiveBackground);
  const unlockStar = useCosmosStore(s => s.unlockStarType);
  const setStar = useCosmosStore(s => s.setActiveStarType);

  const cats: { id: Cat; label: string }[] = [
    { id: 'gravitational', label: t('shop.cat.gravitational') },
    { id: 'orbital', label: t('shop.cat.orbital') },
    { id: 'phenomena', label: t('shop.cat.phenomena') },
    { id: 'background', label: t('shop.cat.background') },
    { id: 'star', label: t('shop.cat.star') },
  ];

  const items = useMemo(() => {
    if (cat === 'gravitational') return GRAVITATIONAL.map(i => ({
      id: i.id,
      name: getCatalogName(lang, 'gravitational', i.id, i.name),
      tier: i.tier, cost: i.cost,
      sub: getCatalogDesc(lang, 'gravitational', i.id, i.effect),
      ownedKey: 'gravitational' as const, requires: i.requires,
    }));
    if (cat === 'orbital') return ORBITAL.map(i => ({
      id: i.id,
      name: getCatalogName(lang, 'orbital', i.id, i.name),
      tier: i.tier, cost: i.cost, sub: '',
      ownedKey: 'orbital' as const, requires: i.requires,
    }));
    if (cat === 'phenomena') return PHENOMENA.map(i => ({
      id: i.id,
      name: getCatalogName(lang, 'phenomena', i.id, i.name),
      tier: i.tier, cost: i.cost,
      sub: getCatalogDesc(lang, 'phenomena', i.id, i.description),
      ownedKey: 'phenomena' as const, requires: undefined,
    }));
    if (cat === 'background') return BACKGROUNDS.map(i => ({
      id: i.id,
      name: getCatalogName(lang, 'background', i.id, i.name),
      tier: i.tier, cost: i.cost,
      sub: getCatalogDesc(lang, 'background', i.id, i.description),
      ownedKey: 'backgrounds' as const, requires: i.requires,
    }));
    return STAR_TYPES.map(i => ({
      id: i.id,
      name: getCatalogName(lang, 'starType', i.id, i.name),
      tier: 1 as 1, cost: i.buyCost,
      sub: `${t('shop.lvl')} ${i.unlockLevel} · ${getCatalogDesc(lang, 'starType', i.id, i.description)}`,
      ownedKey: 'starTypes' as const,
      requires: i.requires,
      starUnlock: i.unlockLevel,
    }));
  }, [cat, lang]);

  const wishlist = useMemo(() => {
    const unowned = items.filter(i => {
      const ownedList: string[] =
        i.ownedKey === 'gravitational' ? owned.gravitational :
        i.ownedKey === 'orbital' ? owned.orbital :
        i.ownedKey === 'phenomena' ? owned.phenomena :
        i.ownedKey === 'backgrounds' ? owned.backgrounds :
        owned.starTypes;
      return !ownedList.includes(i.id);
    });
    if (unowned.length === 0) return null;
    unowned.sort((a, b) => a.cost - b.cost);
    return unowned[0];
  }, [items, ownedGravitational, ownedOrbital, ownedPhenomena, ownedBackgrounds, unlockedStarTypes]);

  const onBuy = (item: typeof items[number]) => {
    let ok = false;
    if (item.ownedKey === 'gravitational') ok = buyG(item.id);
    else if (item.ownedKey === 'orbital') ok = buyO(item.id, item.cost);
    else if (item.ownedKey === 'phenomena') ok = buyP(item.id, item.cost);
    else if (item.ownedKey === 'backgrounds') ok = buyB(item.id, item.cost);
    else ok = unlockStar(item.id as StarTypeId, item.cost);
    if (ok) playPurchaseSound();
  };

  return (
    <div className="shop-tab">
      <div className="shop-balance">
        <span className="shop-balance-label">{t('status.particles')}</span>
        <span className="shop-balance-value">
          <span className="shop-balance-icon">◇</span>
          {particles}
        </span>
      </div>

      <div className="shop-cats">
        {cats.map(c => (
          <button
            key={c.id}
            className="shop-cat-btn"
            data-active={cat === c.id}
            onClick={() => setCat(c.id)}
          >{c.label}</button>
        ))}
      </div>

      {wishlist && (
        <div className="wishlist-preview">
          <span className="label">{t('shop.nextGoal')}</span>
          <div className="wishlist-row">
            <span className="wishlist-name">{wishlist.name}</span>
            <span className="wishlist-need">
              {t('shop.more')} {Math.max(0, wishlist.cost - particles)}
            </span>
          </div>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: `${Math.min(100, (particles / Math.max(1, wishlist.cost)) * 100)}%` }} />
          </div>
        </div>
      )}

      <div className="shop-grid">
        {items.map(item => {
          const ownedList: string[] =
            item.ownedKey === 'gravitational' ? owned.gravitational :
            item.ownedKey === 'orbital' ? owned.orbital :
            item.ownedKey === 'phenomena' ? owned.phenomena :
            item.ownedKey === 'backgrounds' ? owned.backgrounds :
            owned.starTypes;
          const isOwned = ownedList.includes(item.id);
          const isActive =
            (item.ownedKey === 'backgrounds' && owned.activeBg === item.id) ||
            (item.ownedKey === 'starTypes' && owned.activeStar === item.id);
          const requiresMissing = (item.requires ?? []).filter(r => {
            const all = [...owned.gravitational, ...owned.orbital, ...owned.starTypes];
            return !all.includes(r);
          });
          const levelLocked = 'starUnlock' in item && (item as any).starUnlock > owned.level && !isOwned;
          const canBuy = !isOwned && particles >= item.cost && requiresMissing.length === 0 && !levelLocked;

          return (
            <div key={item.id} className="shop-card">
              <div className="shop-card-head">
                <span className="shop-name">{item.name}</span>
                <span className="shop-tier">T{item.tier}</span>
              </div>
              {item.sub && <div className="shop-sub">{item.sub}</div>}
              <div className="shop-card-foot">
                {isOwned ? (
                  item.ownedKey === 'backgrounds' || item.ownedKey === 'starTypes' ? (
                    <button
                      className="btn-pill shop-action"
                      data-active={isActive}
                      onClick={() => {
                        if (item.ownedKey === 'backgrounds') setBg(item.id);
                        else setStar(item.id as StarTypeId);
                      }}
                    >{isActive ? t('shop.active') : t('shop.equip')}</button>
                  ) : (
                    <span className="shop-owned">{t('shop.owned')}</span>
                  )
                ) : levelLocked ? (
                  <span className="shop-lock">{t('shop.lvl')} {(item as any).starUnlock}</span>
                ) : requiresMissing.length > 0 ? (
                  <span className="shop-lock">{t('shop.locked')}</span>
                ) : (
                  <button
                    className="btn-pill shop-action"
                    onClick={() => onBuy(item)}
                    disabled={!canBuy}
                  >◇ {item.cost}</button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        .shop-tab { display: flex; flex-direction: column; gap: 16px; }

        .shop-balance {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          padding: 16px 0 8px;
        }
        .shop-balance-label {
          font-size: 10px;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--text-tertiary);
        }
        .shop-balance-value {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          font-family: var(--font-mono);
          font-size: 32px;
          font-weight: 500;
          letter-spacing: 0.04em;
          color: var(--text-primary);
          font-variant-numeric: tabular-nums;
          line-height: 1;
        }
        .shop-balance-icon {
          font-size: 18px;
          color: var(--text-tertiary);
          font-weight: 400;
        }

        .shop-cats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
        }
        .shop-cat-btn {
          padding: 8px 8px;
          border: 1px solid var(--border-soft);
          background: transparent;
          color: var(--text-secondary);
          font-size: 10px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          border-radius: var(--radius-pill);
          transition: background 0.2s, color 0.2s, border-color 0.2s;
          white-space: nowrap;
        }
        .shop-cat-btn:hover { color: var(--text-primary); border-color: var(--border-medium); }
        .shop-cat-btn[data-active="true"] {
          background: rgba(255,255,255,0.08);
          color: var(--text-primary);
          border-color: var(--border-medium);
        }

        .wishlist-preview {
          padding: 16px;
          border: 1px solid var(--border-soft);
          border-radius: var(--radius-md);
          background: rgba(255,255,255,0.015);
          display: flex; flex-direction: column; gap: 8px;
        }
        .wishlist-preview .label { font-size: 9px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--text-tertiary); }
        .wishlist-row { display: flex; justify-content: space-between; align-items: baseline; }
        .wishlist-name { font-size: 12px; color: var(--text-primary); }
        .wishlist-need { font-family: var(--font-mono); font-size: 10px; color: var(--text-tertiary); }

        .shop-grid { display: flex; flex-direction: column; gap: 8px; }
        .shop-card {
          padding: 16px;
          border: 1px solid var(--border-soft);
          border-radius: var(--radius-md);
          display: flex; flex-direction: column; gap: 8px;
          background: rgba(255,255,255,0.015);
          min-height: 144px;
        }
        .shop-sub { flex: 1 1 auto; }
        .shop-card-foot { margin-top: auto; }
        .shop-card-head { display: flex; justify-content: space-between; align-items: baseline; }
        .shop-name { font-size: 12px; color: var(--text-primary); }
        .shop-tier { font-family: var(--font-mono); font-size: 9px; letter-spacing: 0.12em; color: var(--text-tertiary); }
        .shop-sub { font-size: 10px; color: var(--text-tertiary); line-height: 1.3; }
        .shop-card-foot { display: flex; justify-content: flex-end; align-items: center; }
        .shop-action { font-size: 11px; padding: 8px 16px; }
        .shop-action:disabled { opacity: 0.4; cursor: not-allowed; }
        .shop-owned, .shop-lock { font-family: var(--font-mono); font-size: 10px; letter-spacing: 0.1em; color: var(--text-tertiary); text-transform: uppercase; }

        .bar-track { height: 2px; background: rgba(255,255,255,0.06); border-radius: 999px; overflow: hidden; }
        .bar-fill { height: 100%; background: var(--text-primary); transition: width 0.4s; }
      `}</style>
    </div>
  );
}
