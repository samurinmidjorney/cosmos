import { ReactNode } from 'react';
import { X } from 'lucide-react';

interface Props {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

export function Modal({ open, title, onClose, children }: Props) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <h2>{title}</h2>
          <button className="btn-circle modal-close" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
      <style>{`
        .modal-backdrop {
          position: fixed; inset: 0; background: rgba(0,0,0,0.85); z-index: 50;
          display: flex; align-items: center; justify-content: center; padding: 24px;
        }
        .modal {
          width: 100%; max-width: 600px; max-height: 80vh; overflow: hidden;
          background: var(--bg-elevated); border: 1px solid var(--border-medium);
          border-radius: var(--radius-lg);
          display: flex; flex-direction: column;
        }
        .modal-head {
          display: flex; justify-content: space-between; align-items: center;
          padding: 20px 24px;
          border-bottom: 1px solid var(--border-soft);
        }
        .modal-head h2 { font-size: 16px; font-weight: 500; letter-spacing: 0.04em; }
        .modal-close { width: 32px; height: 32px; }
        .modal-body {
          padding: 20px 24px 24px;
          overflow-y: auto;
          scrollbar-width: thin;
          scrollbar-color: rgba(255,255,255,0.15) transparent;
        }
        .modal-body::-webkit-scrollbar { width: 4px; }
        .modal-body::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 2px; }
      `}</style>
    </div>
  );
}
