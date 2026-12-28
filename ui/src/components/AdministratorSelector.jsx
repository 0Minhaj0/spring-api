import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

function initials(name) {
  return (name || '').split(' ').filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || '—'
}

export default function AdministratorSelector({ employees, administratorId, administratorName, onSelect }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="account-wrap">
      <button className="account" type="button" onClick={() => setIsOpen((open) => !open)} aria-expanded={isOpen} aria-haspopup="listbox">
        <span className="account-avatar">{initials(administratorName)}</span>
        <span><strong>{administratorName || 'No administrator available'}</strong><small>Administrator</small></span>
        <ChevronDown size={16} />
      </button>
      {isOpen && (
        <div className="administrator-menu" role="listbox" aria-label="Select administrator">
          {employees.length ? employees.map((employee) => (
            <button key={employee.id} type="button" role="option" aria-selected={String(employee.id) === administratorId} className={String(employee.id) === administratorId ? 'selected' : ''} onClick={() => { onSelect(employee); setIsOpen(false) }}>
              <span>{initials(employee.name)}</span><strong>{employee.name}</strong>
            </button>
          )) : <p>No employees are available.</p>}
        </div>
      )}
    </div>
  )
}
