import { useState } from 'react';
import { StatusTab } from './StatusTab';
import { MissionsTab } from './MissionsTab';
import { ShopTab } from './ShopTab';
import { useT } from '../../lib/i18n';

type Tab = 'status' | 'missions' | 'shop';

export function TabsCard() {
  const [tab, setTab] = useState<Tab>('status');
  const t = useT();
  return (
    <div className="card tabs-card">
      <div className="tab-bar">
        <button data-active={tab === 'status'} onClick={() => setTab('status')}>{t('tab.status')}</button>
        <button data-active={tab === 'missions'} onClick={() => setTab('missions')}>{t('tab.missions')}</button>
        <button data-active={tab === 'shop'} onClick={() => setTab('shop')}>{t('tab.shop')}</button>
      </div>
      <div className="tab-content">
        {tab === 'status' && <StatusTab />}
        {tab === 'missions' && <MissionsTab />}
        {tab === 'shop' && <ShopTab />}
      </div>
    </div>
  );
}
