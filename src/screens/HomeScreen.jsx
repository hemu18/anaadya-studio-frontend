import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PlusCircle, Image, Users, Ruler, ChevronRight } from 'lucide-react'
import Header from '../components/Header'
import LoadingSpinner from '../components/LoadingSpinner'
import useSessionStore from '../store/sessionStore'
import { api } from '../api/client'

const TYPE_ICONS = { catalog: Image, model: Users, dimension: Ruler }
const TYPE_COLORS = {
  catalog: 'text-amber-400', model: 'text-purple-400', dimension: 'text-blue-400'
}
const STATUS_COLORS = {
  approved: 'text-green-400 bg-green-900 bg-opacity-30',
  rejected: 'text-red-400 bg-red-900 bg-opacity-30',
  pending: 'text-gold bg-gold bg-opacity-10',
}

export default function HomeScreen() {
  const navigate = useNavigate()
  const { recentGenerations, monthlyCount, setRecentGenerations, resetSession } = useSessionStore()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    resetSession()
    loadLog()
  }, [])

  const loadLog = async () => {
    try {
      const res = await api.getLog({ limit: 5 })
      const entries = res.data.entries || []
      const all = await api.getLog({ limit: 1000 })
      const allEntries = all.data.entries || []
      const counts = allEntries.reduce((acc, e) => {
        acc[e.image_type] = (acc[e.image_type] || 0) + 1
        return acc
      }, { catalog: 0, model: 0, dimension: 0 })
      setRecentGenerations(entries, counts)
    } catch (e) {
      // Log not yet created — that's fine
    } finally {
      setLoading(false)
    }
  }

  const handleNewImage = () => {
    resetSession()
    navigate('/type')
  }

  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-4xl mx-auto px-4 py-10">

        {/* Hero */}
        <div className="text-center mb-12">
          <div className="text-gold text-5xl mb-4 shimmer">✦</div>
          <h1 className="font-serif text-gold text-4xl tracking-widest mb-2">
            ANAADYA STUDIO
          </h1>
          <p className="text-gold text-opacity-50 text-sm tracking-widest">
            TIMELESS BEAUTY. BLESSED BY ELEGANCE.
          </p>
        </div>

        {/* CTA */}
        <div className="flex justify-center mb-12">
          <button onClick={handleNewImage} className="btn-primary flex items-center gap-2 text-base px-8 py-4">
            <PlusCircle size={20} />
            Create New Image
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          {[
            { type: 'catalog', label: 'Catalog', Icon: Image },
            { type: 'model', label: 'Model', Icon: Users },
            { type: 'dimension', label: 'Dimension', Icon: Ruler },
          ].map(({ type, label, Icon }) => (
            <div key={type} className="card text-center">
              <Icon size={24} className={`${TYPE_COLORS[type]} mx-auto mb-2`} />
              <div className="text-gold text-2xl font-bold">
                {monthlyCount[type] || 0}
              </div>
              <div className="text-gold text-opacity-50 text-xs tracking-widest mt-1">
                {label.toUpperCase()}
              </div>
            </div>
          ))}
        </div>

        {/* Recent */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="section-title">Recent Generations</h2>
            <button
              onClick={() => navigate('/log')}
              className="text-gold text-opacity-60 hover:text-opacity-100
                         text-sm flex items-center gap-1 transition-opacity"
            >
              View All <ChevronRight size={14} />
            </button>
          </div>

          {loading ? (
            <div className="py-8 flex justify-center">
              <LoadingSpinner message="Loading log..." />
            </div>
          ) : recentGenerations.length === 0 ? (
            <div className="py-12 text-center">
              <div className="text-gold text-opacity-20 text-4xl mb-3">◈</div>
              <p className="text-gold text-opacity-40 text-sm">
                No images generated yet.
              </p>
              <p className="text-gold text-opacity-30 text-xs mt-1">
                Create your first image to get started.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentGenerations.map((entry) => {
                const Icon = TYPE_ICONS[entry.image_type] || Image
                return (
                  <div key={entry.log_id}
                       className="flex items-center gap-4 p-3 rounded-lg
                                  hover:bg-navy-dark transition-colors">
                    <Icon size={16} className={TYPE_COLORS[entry.image_type]} />
                    <div className="flex-1 min-w-0">
                      <p className="text-gold-pale text-sm font-medium truncate">
                        {entry.product_name}
                      </p>
                      <p className="text-gold text-opacity-40 text-xs">
                        {entry.product_type} · {entry.image_type}
                        {entry.rotation_slot ? ` · Slot ${entry.rotation_slot}` : ''}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className={`text-xs px-2 py-0.5 rounded capitalize
                                        ${STATUS_COLORS[entry.approval_status]}`}>
                        {entry.approval_status}
                      </span>
                      <p className="text-gold text-opacity-30 text-xs mt-1">
                        {new Date(entry.date).toLocaleDateString('en-IN')}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Footer note */}
        <p className="text-center text-gold text-opacity-20 text-xs mt-8 tracking-wide">
          ANAADYA STUDIO V1 · ALL IMAGES REQUIRE HUMAN APPROVAL BEFORE USE
        </p>
      </div>
    </div>
  )
}
