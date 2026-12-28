import { ArrowDownUp, ChevronDown, Mail, MoreHorizontal, Pencil, Trash2, UsersRound } from 'lucide-react'
import { useState } from 'react'

function initials(name) {
  return name.split(' ').filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || '–'
}

export default function EmployeeTable({ employees, loading, error, onRetry, onEdit, onDelete, sort, onSort }) {
  const [openMenu, setOpenMenu] = useState(null)

  if (loading) return <div className="table-state"><span className="spinner" /><h3>Loading your team</h3><p>Fetching the latest employee directory.</p></div>
  if (error) return <div className="table-state error-state"><div className="state-icon">!</div><h3>We couldn’t load employees</h3><p>{error}</p><button className="button button-secondary" onClick={onRetry}>Try again</button></div>
  if (!employees.length) return <div className="table-state"><div className="empty-icon"><UsersRound size={27} /></div><h3>No employees found</h3><p>Try changing your search or add the first person to your team.</p></div>

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th><button className="sort-button" onClick={() => onSort('name')}>Employee <ArrowDownUp size={14} /></button></th>
            <th><button className="sort-button" onClick={() => onSort('email')}>Contact <ArrowDownUp size={14} /></button></th>
            <th className="hide-mobile">ID</th>
            <th aria-label="Actions" />
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td data-label="Employee"><div className="person-cell"><span className="avatar">{initials(employee.name)}</span><span><strong>{employee.name}</strong><small className="mobile-id">Employee #{employee.id}</small></span></div></td>
              <td data-label="Contact"><a className="email-link" href={`mailto:${employee.email}`}><Mail size={15} />{employee.email}</a></td>
              <td className="hide-mobile"><span className="id-badge">#{employee.id}</span></td>
              <td className="actions-cell">
                <div className="row-actions">
                  <button className="row-action edit" type="button" onClick={() => onEdit(employee)} aria-label={`Edit ${employee.name}`}><Pencil size={16} /></button>
                  <button className="row-action delete" type="button" onClick={() => onDelete(employee)} aria-label={`Delete ${employee.name}`}><Trash2 size={16} /></button>
                  <button className="row-action more" type="button" onClick={() => setOpenMenu(openMenu === employee.id ? null : employee.id)} aria-label={`More actions for ${employee.name}`}><MoreHorizontal size={18} /></button>
                  {openMenu === employee.id && <div className="row-menu"><button onClick={() => { onEdit(employee); setOpenMenu(null) }}><Pencil size={15} /> Edit employee</button><button className="menu-delete" onClick={() => { onDelete(employee); setOpenMenu(null) }}><Trash2 size={15} /> Remove employee</button></div>}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="table-footer"><span>Sorted by {sort.field} <ChevronDown size={14} /></span><span>{employees.length} employee{employees.length === 1 ? '' : 's'} shown</span></div>
    </div>
  )
}
