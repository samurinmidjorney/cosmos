import { ReactNode, useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface Props {
  title: string;
  description?: string;
  collapsible?: boolean;
  defaultCollapsed?: boolean;
  children: ReactNode;
}

export function Section({ title, description, collapsible, defaultCollapsed, children }: Props) {
  const [collapsed, setCollapsed] = useState(!!defaultCollapsed);
  const onClick = collapsible ? () => setCollapsed(c => !c) : undefined;

  return (
    <div className="mission-section">
      <div
        className="section-header"
        data-collapsible={collapsible ? 'true' : 'false'}
        onClick={onClick}
        role={collapsible ? 'button' : undefined}
      >
        <span className="section-title">{title}</span>
        <div className="section-header-right">
          {description && <span className="section-desc">{description}</span>}
          {collapsible && (
            <ChevronDown
              size={14}
              style={{
                opacity: 0.5,
                transition: 'transform 0.2s',
                transform: collapsed ? 'rotate(-90deg)' : 'rotate(0deg)',
              }}
            />
          )}
        </div>
      </div>
      {!collapsed && <div className="section-content">{children}</div>}
      <style>{`
        .mission-section { margin-bottom: 24px; }
        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          width: 100%;
          padding: 8px 0;
          background: transparent;
        }
        .section-header-right {
          display: flex;
          align-items: baseline;
          gap: 8px;
        }
        .section-title {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.1em;
          color: var(--text-secondary);
          text-transform: uppercase;
        }
        .section-desc {
          font-size: 10px;
          color: var(--text-tertiary);
        }
        .section-content {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 16px;
        }
      `}</style>
    </div>
  );
}
