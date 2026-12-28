import { AlertTriangle, X } from 'lucide-react'

export default function ConfirmDialog({ employee, onClose, onConfirm, saving }) {
  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={onClose}>
      <section className="dialog confirm-dialog" role="dialog" aria-modal="true" aria-labelledby="delete-dialog-title" onMouseDown={(event) => event.stopPropagation()}>
        <button className="icon-button dialog-close" type="button" onClick={onClose} aria-label="Close dialog"><X size={20} /></button>
        <div className="warning-icon"><AlertTriangle size={23} /></div>
        <h2 id="delete-dialog-title">Remove employee?</h2>
        <p><strong>{employee.name}</strong> will be permanently removed from the employee directory. This action cannot be undone.</p>
        <footer className="dialog-actions">
          <button className="button button-secondary" type="button" onClick={onClose} disabled={saving}>Keep employee</button>
          <button className="button button-danger" type="button" onClick={onConfirm} disabled={saving}>{saving ? 'Removing…' : 'Remove employee'}</button>
        </footer>
      </section>
    </div>
  )
}
