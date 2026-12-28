import { useEffect, useMemo, useState } from 'react'
import { Bell, BriefcaseBusiness, LayoutDashboard, Menu, Plus, Search, Settings, SlidersHorizontal, UsersRound, X } from 'lucide-react'
import { usersApi } from './api/usersApi'
import AllisonBurgus from './components/AllisonBurgus'
import AdministratorSelector from './components/AdministratorSelector'
import EmployeeForm from './components/EmployeeForm'
import ConfirmDialog from './components/ConfirmDialog'
import EmployeeTable from './components/EmployeeTable'

const navItems = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Employees', icon: UsersRound, active: true },
  { label: 'Workspace', icon: BriefcaseBusiness },
  { label: 'Settings', icon: Settings },
]

const filterOptions = [
  { value: 'all', label: 'All employees' },
  { value: 'a-m', label: 'Names A–M' },
  { value: 'n-z', label: 'Names N–Z' },
]

const administratorStorageKey = 'emploice-selected-administrator'

function employeeInitials(name) {
  return (name || '').split(' ').filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || '—'
}

function smallestIdEmployee(employees) {
  return [...employees].sort((first, second) => {
    const idDifference = Number(first.id) - Number(second.id)
    return Number.isNaN(idDifference) || idDifference === 0
      ? String(first.id).localeCompare(String(second.id), undefined, { numeric: true })
      : idDifference
  })[0]
}

export default function App() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState({ field: 'name', direction: 'asc' })
  const [nameFilter, setNameFilter] = useState('all')
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [formEmployee, setFormEmployee] = useState(undefined)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [deleteEmployee, setDeleteEmployee] = useState(null)
  const [saving, setSaving] = useState(false)
  const [notice, setNotice] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [administratorId, setAdministratorId] = useState(() => window.localStorage.getItem(administratorStorageKey))

  async function loadEmployees() {
    setLoading(true)
    setError('')
    try {
      const data = await usersApi.list()
      setEmployees(Array.isArray(data) ? data : [])
    } catch (requestError) {
      setError(requestError.message || 'Check that the API is running and try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadEmployees() }, [])
  useEffect(() => {
    if (loading || error) return

    const selectedAdministrator = employees.find((employee) => String(employee.id) === administratorId)
    const nextAdministrator = selectedAdministrator || smallestIdEmployee(employees)
    const nextAdministratorId = nextAdministrator ? String(nextAdministrator.id) : null

    if (nextAdministratorId !== administratorId) setAdministratorId(nextAdministratorId)
    if (nextAdministratorId) window.localStorage.setItem(administratorStorageKey, nextAdministratorId)
    else window.localStorage.removeItem(administratorStorageKey)
  }, [administratorId, employees, error, loading])

  useEffect(() => {
    if (!notice) return undefined
    const timeout = window.setTimeout(() => setNotice(''), 3600)
    return () => window.clearTimeout(timeout)
  }, [notice])

  const administrator = useMemo(
    () => employees.find((employee) => String(employee.id) === administratorId) || null,
    [administratorId, employees],
  )

  const administratorInitials = employeeInitials(administrator?.name)

  const filteredEmployees = useMemo(() => {
    const query = search.trim().toLowerCase()
    const list = employees.filter(({ name, email }) => {
      const firstLetter = (name || '').trim().charAt(0).toLowerCase()
      const matchesSearch = !query || name?.toLowerCase().includes(query) || email?.toLowerCase().includes(query)
      const matchesFilter = nameFilter === 'all'
        || (nameFilter === 'a-m' && firstLetter >= 'a' && firstLetter <= 'm')
        || (nameFilter === 'n-z' && firstLetter >= 'n' && firstLetter <= 'z')
      return matchesSearch && matchesFilter
    })
    return [...list].sort((a, b) => {
      const result = String(a[sort.field] || '').localeCompare(String(b[sort.field] || ''), undefined, { sensitivity: 'base' })
      return sort.direction === 'asc' ? result : -result
    })
  }, [employees, nameFilter, search, sort])

  function toggleSort(field) {
    setSort((current) => ({ field, direction: current.field === field && current.direction === 'asc' ? 'desc' : 'asc' }))
  }

  function openAdd() { setFormEmployee(undefined); setIsFormOpen(true) }
  function openEdit(employee) { setFormEmployee(employee); setIsFormOpen(true) }

  function selectAdministrator(employee) {
    const nextAdministratorId = String(employee.id)
    setAdministratorId(nextAdministratorId)
    window.localStorage.setItem(administratorStorageKey, nextAdministratorId)
  }

  async function saveEmployee(values) {
    setSaving(true)
    try {
      if (formEmployee) {
        await usersApi.update(formEmployee.id, values)
        setNotice('Employee details updated successfully.')
      } else {
        await usersApi.create(values)
        setNotice('New employee added to the directory.')
      }
      setIsFormOpen(false)
      await loadEmployees()
    } catch (requestError) {
      setNotice(requestError.message || 'Unable to save the employee.')
    } finally {
      setSaving(false)
    }
  }

  async function removeEmployee() {
    if (!deleteEmployee) return
    setSaving(true)
    try {
      await usersApi.remove(deleteEmployee.id)
      setNotice('Employee removed from the directory.')
      setDeleteEmployee(null)
      await loadEmployees()
    } catch (requestError) {
      setNotice(requestError.message || 'Unable to remove the employee.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? 'is-open' : ''}`}>
        <div className="brand"><div className="brand-lockup"><span className="brand-mark"><span /></span><span>Emploice</span></div><button className="sidebar-close" onClick={() => setSidebarOpen(false)} aria-label="Close navigation"><X size={19} /></button><small className="brand-tagline">Employees must wash hands.</small></div>
        <nav>{navItems.map(({ label, icon: Icon, active }) => <a href="#" key={label} className={active ? 'nav-item active' : 'nav-item'} onClick={(event) => event.preventDefault()}><Icon size={19} />{label}{label === 'Employees' && <span className="nav-count">{employees.length}</span>}</a>)}</nav>
        <div className="sidebar-bottom"><div className="help-card"><span className="help-icon">?</span><strong>Need a hand?</strong><p>Explore our help center for quick answers.</p><a href="#help" onClick={(event) => event.preventDefault()}>Visit help center →</a></div></div>
        <AdministratorSelector employees={employees} administratorId={administratorId} administratorName={administrator?.name} onSelect={selectAdministrator} />
      </aside>

      <main className="main-content">
        <header className="topbar"><button className="mobile-menu" onClick={() => setSidebarOpen(true)} aria-label="Open menu"><Menu size={22} /></button><div className="breadcrumb"><span>People</span><span>/</span><strong>Employees</strong></div><div className="topbar-actions"><button className="notification" aria-label="Notifications"><Bell size={19} /><i /></button><span className="topbar-avatar">{administratorInitials}</span></div></header>
        <div className="content">
          <section className="page-heading"><div><span className="eyebrow">Team directory</span><h1>Employees</h1><p>Manage the people who make your organization exceptional.</p></div><button className="button button-primary add-button" onClick={openAdd}><Plus size={18} />Add employee</button></section>

          <section className="metrics" aria-label="Employee overview"><article className="metric-card metric-primary"><div><span>Team members</span><strong>{employees.length}</strong><small><b>Live</b> from your directory</small></div><span className="metric-icon"><UsersRound size={21} /></span></article><article className="metric-card"><div><span>Directory health</span><strong>{employees.length ? '100%' : '—'}</strong><small>Profiles currently visible</small></div><span className="metric-icon pale"><BriefcaseBusiness size={21} /></span></article><article className="metric-card"><div><span>Showing now</span><strong>{filteredEmployees.length}</strong><small>{search ? 'Matching your search' : 'Available employee records'}</small></div><span className="metric-icon lavender"><SlidersHorizontal size={20} /></span></article></section>

          <section className="directory-card"><div className="directory-header"><div><h2>Employee directory</h2><p>Search, update, and organize your team.</p></div><div className="filter-wrap"><button className={`filter-button ${nameFilter !== 'all' ? 'filter-active' : ''}`} onClick={() => setIsFilterOpen((open) => !open)}><SlidersHorizontal size={16} />{nameFilter === 'all' ? 'Filters' : filterOptions.find((option) => option.value === nameFilter)?.label}</button>{isFilterOpen && <div className="filter-menu">{filterOptions.map((option) => <button className={option.value === nameFilter ? 'selected' : ''} key={option.value} onClick={() => { setNameFilter(option.value); setIsFilterOpen(false) }}>{option.label}</button>)}</div>}</div></div><div className="toolbar"><label className="search-box"><Search size={18} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by name or email…" aria-label="Search employees" />{search && <button onClick={() => setSearch('')} aria-label="Clear search"><X size={15} /></button>}</label><span className="results-text">{filteredEmployees.length} of {employees.length} people</span></div><EmployeeTable employees={filteredEmployees} loading={loading} error={error} onRetry={loadEmployees} onEdit={openEdit} onDelete={setDeleteEmployee} sort={sort} onSort={toggleSort} /></section>
        </div>
      </main>
      {notice && <div className="toast" role="status">{notice}</div>}
      {isFormOpen && <EmployeeForm employee={formEmployee} onClose={() => setIsFormOpen(false)} onSave={saveEmployee} saving={saving} />}
      {deleteEmployee && <ConfirmDialog employee={deleteEmployee} onClose={() => setDeleteEmployee(null)} onConfirm={removeEmployee} saving={saving} />}
      {sidebarOpen && <button className="mobile-overlay" onClick={() => setSidebarOpen(false)} aria-label="Close navigation" />}
      <AllisonBurgus />
    </div>
  )
}
