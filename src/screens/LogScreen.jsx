import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Download, Filter, ArrowLeft } from 'lucide-react'
import Header from '../components/Header'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'
import { api } from '../api/client'

const STATUS_COLORS = {
  approved: 'text-green-400',
  rejected: 'text-red-400',
  pending: 'text-yellow-400',
}

export default function LogScreen() {
  const navigate = useNavigate()
  const [entries, setEntries] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filters, setFilters] = useState({
    image_type: '', status: '', date_from: '', date_to: '',
  })
  const [showFilters, setShowFilters] = useState(false)
  const [exporting, setExporting] = useState(false)

  useEffect(() => { loadLog() }, [filters])

  const loadLog = async () => {
    setLoading(true)
    try {
      const params = Object.fromEntries(
        Object.entries(filters).filter(([_, v]) => v !== '')
      )
      const res = await api.getLog({ ...params, limit: 100 })
      setEntries(res.data.entries || [])
      setTotal(res.data.total || 0)
    } catch (err) {
      setError('Could not load generation log.')
    } finally {
      setLoading(false)
    }
  }

  const handleExport = async () => {
    setExporting(true)
    try {
      const params = Object.fromEntries(
        Object.entries(filters).filter(([_, v]) => v !== '')
      )
      const res = await api.exportLog(params)
      const url = URL.createObjectURL(new Blob([res.data]))
      const link = document.createElement('a')
      link.href = url
      link.download = `anaadya-log-${new Date().toISOString().slice(0,10)}.csv`
      link.click()
    } catch (err) {
      setError('Export failed. Please try again.')
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-5xl mx-auto px-4 py-8">

        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/')}
                    className="text-gold text-opacity-60 hover:text-opacity-100 transition-opacity">
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="section-title text-xl mb-0">Generation Log</h1>
              <p className="text-gold text-opacity-40 text-xs">{total} total entries</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn-secondary flex items-center gap-2 py-2 text-xs"
            >
              <Filter size={14} /> Filter
            </button>
            <button
              onClick={handleExport}
              disabled={exporting}
              className="btn-primary flex items-center gap-2 py-2 text-xs"
            >
              <Download size={14} />
              {exporting ? 'Exporting...' : 'Export CSV'}
            </button>
          </div>
        </div>

        <ErrorMessage message={error} onDismiss={() => setError('')} />

        {showFilters && (
          <div className="card mb-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="label">Type</label>
              <select
                value={filters.image_type}
                onChange={e => setFilters(f => ({ ...f, image_type: e.target.value }))}
                className="select-field"
              >
                <option value="">All</option>
                <option value="catalog">Catalog</option>
                <option value="model">Model</option>
                <option value="dimension">Dimension</option>
              </select>
            </div>
            <div>
              <label className="label">Status</label>
              <select
                value={filters.status}
                onChange={e => setFilters(f => ({ ...f, status: e.target.value }))}
                className="select-field"
              >
                <option value="">All</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
                <option value="pending">Pending</option>
              </select>
            </div>
            <div>
              <label className="label">From Date</label>
              <input
                type="date"
                value={filters.date_from}
                onChange={e => setFilters(f => ({ ...f, date_from: e.target.value }))}
                className="input-field"
              />
            </div>
            <div>
              <label className="label">To Date</label>
              <input
                type="date"
                value={filters.date_to}
                onChange={e => setFilters(f => ({ ...f, date_to: e.target.value }))}
                className="input-field"
              />
            </div>
          </div>
        )}

        {loading ? (
          <div className="py-16 flex justify-center">
            <LoadingSpinner message="Loading log..." />
          </div>
        ) : entries.length === 0 ? (
          <div className="card py-16 text-center">
            <div className="text-gold text-opacity-20 text-4xl mb-4">◈</div>
            <p className="text-gold text-opacity-40">No entries found.</p>
          </div>
        ) : (
          <div className="card overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-gold text-opacity-50 text-xs tracking-widest border-b border-gold border-opacity-15">
                  {['#','PRODUCT','TYPE','DATE','SLOT','ATTEMPTS','STATUS','NOTE'].map(h => (
                    <th key={h} className="text-left pb-3 pr-4 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gold divide-opacity-10">
                {entries.map((entry, i) => (
                  <tr key={entry.log_id} className="hover:bg-navy-dark transition-colors">
                    <td className="py-3 pr-4 text-gold text-opacity-30">{i + 1}</td>
                    <td className="py-3 pr-4">
                      <p className="text-gold-pale font-medium">{entry.product_name}</p>
                      <p className="text-gold text-opacity-40 text-xs">{entry.product_type}</p>
                    </td>
                    <td className="py-3 pr-4 capitalize text-gold text-opacity-70">
                      {entry.image_type}
                    </td>
                    <td className="py-3 pr-4 text-gold text-opacity-50 text-xs whitespace-nowrap">
                      {new Date(entry.date).toLocaleDateString('en-IN')}
                    </td>
                    <td className="py-3 pr-4 text-gold text-opacity-70">
                      {entry.rotation_slot || '—'}
                    </td>
                    <td className="py-3 pr-4 text-gold text-opacity-70 text-center">
                      {entry.attempts}
                    </td>
                    <td className="py-3 pr-4">
                      <span className={`capitalize text-xs font-medium
                                        ${STATUS_COLORS[entry.approval_status] || 'text-gold'}`}>
                        {entry.approval_status}
                      </span>
                    </td>
                    <td className="py-3 text-gold text-opacity-40 text-xs max-w-[150px] truncate">
                      {entry.user_note || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
