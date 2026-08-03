import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles, ChevronDown, ChevronUp } from 'lucide-react'
import Header from '../components/Header'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'
import useSessionStore from '../store/sessionStore'
import { api } from '../api/client'

export default function RotationScreen() {
  const navigate = useNavigate()
  const {
    suggestedSlot, slotDetails, allSlots, last5Slots,
    selectedSlot, setSuggestedSlot, setSelectedSlot,
  } = useSessionStore()

  const [loading, setLoading] = useState(true)
  const [showMatrix, setShowMatrix] = useState(false)
  const [error, setError] = useState('')
  const [confirmed, setConfirmed] = useState(false)

  useEffect(() => {
    loadSuggestion()
  }, [])

  const loadSuggestion = async () => {
    try {
      const res = await api.getRotationSuggestion()
      const { suggested_slot, slot_details, last_5_slots, all_slots } = res.data
      setSuggestedSlot(suggested_slot, slot_details, last_5_slots, all_slots)
    } catch (err) {
      setError('Could not load style suggestion. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleUseSlot = (slot, details) => {
    setSelectedSlot(slot, details)
    setConfirmed(true)
    setShowMatrix(false)
  }

  const handleNext = () => navigate('/prompt')

  if (loading) {
    return (
      <div className="min-h-screen">
        <Header showSteps />
        <div className="flex items-center justify-center h-64">
          <LoadingSpinner message="Loading style suggestion..." />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Header showSteps />
      <div className="max-w-2xl mx-auto px-4 py-10">

        <div className="mb-8 text-center">
          <h1 className="section-title text-2xl mb-2">Model Style</h1>
          <p className="text-gold text-opacity-50 text-sm">
            Each product gets a unique model style — rotating for variety
          </p>
        </div>

        <ErrorMessage message={error} onDismiss={() => setError('')} />

        {/* Suggested slot card */}
        {suggestedSlot && (
          <div className="card mb-6">
            <div className="flex items-center gap-2 mb-5">
              <Sparkles size={16} className="text-gold" />
              <span className="text-gold text-sm font-medium tracking-wide">
                Suggested Style — Slot {suggestedSlot}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              {[
                { label: 'Complexion', value: slotDetails?.complexion },
                { label: 'Outfit', value: slotDetails?.outfit },
                { label: 'Hairstyle', value: slotDetails?.hairstyle },
              ].map(({ label, value }) => (
                <div key={label} className="bg-navy-dark rounded-lg p-4 text-center">
                  <div className="text-gold text-opacity-50 text-xs tracking-widest mb-2">
                    {label.toUpperCase()}
                  </div>
                  <div className="text-gold-pale text-sm font-medium">{value}</div>
                </div>
              ))}
            </div>

            {(!confirmed || selectedSlot !== suggestedSlot) && (
              <button
                onClick={() => handleUseSlot(suggestedSlot, slotDetails)}
                className="btn-primary w-full"
              >
                Use This Style ✓
              </button>
            )}

            {confirmed && selectedSlot === suggestedSlot && (
              <div className="flex items-center justify-center gap-2 py-3
                              bg-green-900 bg-opacity-20 rounded-lg border
                              border-green-500 border-opacity-30">
                <span className="text-green-400 text-sm">✓ Style confirmed</span>
              </div>
            )}
          </div>
        )}

        {/* Matrix toggle */}
        <button
          onClick={() => setShowMatrix(!showMatrix)}
          className="w-full flex items-center justify-center gap-2 py-3
                     text-gold text-opacity-60 hover:text-opacity-100
                     text-sm transition-opacity"
        >
          {showMatrix ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          {showMatrix ? 'Hide' : 'Choose a different style'}
        </button>

        {showMatrix && (
          <div className="mt-4 card overflow-x-auto">
            <h3 className="section-title mb-4">Full Style Matrix</h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-gold text-opacity-50 text-xs tracking-widest">
                  <th className="text-left pb-3">SLOT</th>
                  <th className="text-left pb-3">COMPLEXION</th>
                  <th className="text-left pb-3">OUTFIT</th>
                  <th className="text-left pb-3">HAIRSTYLE</th>
                  <th className="pb-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold divide-opacity-10">
                {(allSlots || []).map((slot) => {
                  const isUsed = last5Slots.includes(slot.slot)
                  const isSelected = selectedSlot === slot.slot
                  return (
                    <tr key={slot.slot}
                        className={`${isUsed ? 'opacity-30' : 'hover:bg-navy-dark'}
                                    transition-colors`}>
                      <td className="py-3 font-bold text-gold">{slot.slot}</td>
                      <td className="py-3 text-gold-pale">{slot.complexion}</td>
                      <td className="py-3 text-gold-pale">{slot.outfit}</td>
                      <td className="py-3 text-gold-pale">{slot.hairstyle}</td>
                      <td className="py-3">
                        {isUsed ? (
                          <span className="text-xs text-gold text-opacity-30">Recent</span>
                        ) : isSelected ? (
                          <span className="text-xs text-green-400">✓ Selected</span>
                        ) : (
                          <button
                            onClick={() => handleUseSlot(slot.slot, slot)}
                            className="text-xs text-gold hover:text-gold-light
                                       border border-gold border-opacity-30
                                       hover:border-opacity-60 px-2 py-1 rounded
                                       transition-colors"
                          >
                            Use
                          </button>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex gap-4 mt-8">
          <button onClick={() => navigate('/upload')} className="btn-secondary flex-1">
            Back
          </button>
          <button
            onClick={handleNext}
            disabled={!confirmed && !selectedSlot}
            className="btn-primary flex-1"
          >
            Next — Review Prompt
          </button>
        </div>
      </div>
    </div>
  )
}
