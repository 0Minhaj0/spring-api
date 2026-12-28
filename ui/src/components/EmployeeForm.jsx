import { X } from 'lucide-react'
import { useEffect, useState } from 'react'

const blankEmployee = { name: '', email: '' }

export default function EmployeeForm({ employee, onClose, onSave, saving }) {
  const [values, setValues] = useState(blankEmployee)
  const [errors, setErrors] = useState({})
  const isEditing = Boolean(employee)

  useEffect(() => {
    setValues(employee ? { name: employee.name, email: employee.email } : blankEmployee)
    setErrors({})
  }, [employee])

  function validate() {
    const nextErrors = {}
    if (!values.name.trim()) nextErrors.name = 'Enter an employee name.'
    if (!values.email.trim()) nextErrors.email = 'Enter an email address.'
    else if (!/^\S+@\S+\.\S+$/.test(values.email)) nextErrors.email = 'Enter a valid email address.'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (validate()) onSave({ name: values.name.trim(), email: values.email.trim() })
  }

  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={onClose}>
      <section className="dialog employee-dialog" role="dialog" aria-modal="true" aria-labelledby="employee-form-title" onMouseDown={(event) => event.stopPropagation()}>
        <header className="dialog-header">
          <div>
            <span className="eyebrow">People directory</span>
            <h2 id="employee-form-title">{isEditing ? 'Edit employee' : 'Add employee'}</h2>
            <p>{isEditing ? 'Update the details for this team member.' : 'Create a profile for a new team member.'}</p>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close dialog"><X size={20} /></button>
        </header>
        <form onSubmit={handleSubmit} noValidate>
          <label className="field-label" htmlFor="employee-name">Full name</label>
          <input id="employee-name" className={errors.name ? 'input has-error' : 'input'} value={values.name} onChange={(event) => setValues({ ...values, name: event.target.value })} placeholder="e.g. Olivia Martin" autoFocus />
          {errors.name && <span className="field-error">{errors.name}</span>}

          <label className="field-label field-spacing" htmlFor="employee-email">Work email</label>
          <input id="employee-email" className={errors.email ? 'input has-error' : 'input'} type="email" value={values.email} onChange={(event) => setValues({ ...values, email: event.target.value })} placeholder="olivia@company.com" />
          {errors.email && <span className="field-error">{errors.email}</span>}

          <footer className="dialog-actions">
            <button className="button button-secondary" type="button" onClick={onClose} disabled={saving}>Cancel</button>
            <button className="button button-primary" type="submit" disabled={saving}>{saving ? 'Saving…' : isEditing ? 'Save changes' : 'Add employee'}</button>
          </footer>
        </form>
      </section>
    </div>
  )
}
