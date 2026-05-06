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
        <div>
          <span className="section-title">{title}</span>
          {description && <span className="section-desc">{description}</span>}
        </div>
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
      {!collapsed && <div className="section-content">{children}</div>}
      <style>{`
        .mission-section { margin-bottom: 20px; }
        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          width: 100%;
          padding: 6px 0;
          border-bottom: 1px solid var(--border-soft);
          background: transparent;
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
          margin-left: 8px;
        }
        .section-content {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 12px;
        }
      `}</style>
    </div>
  );
}
