import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, Edit3, AlertCircle } from 'lucide-react'
import Header from '../components/Header'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorMessage from '../components/ErrorMessage'
import useSessionStore from '../store/sessionStore'
import { api } from '../api/client'

export default function PromptReviewScreen() {
  const navigate = useNavigate()
  const {
    selectedImageType, productDetails, selectedSlot, slotDetails,
    builtPrompt, promptWarnings, setBuiltPrompt, setFinalPrompt, setGateStatus,
  } = useSessionStore()

  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [additionalInstructions, setAdditionalInstructions] = useState('')
  const [warnings, setWarnings] = useState([])
  const [error, setError] = useState('')
  const [generating, setGenerating] = useState(false)

  useEffect(() => { buildPrompt() }, [])

  const buildPrompt = async () => {
    try {
      const res = await api.buildPrompt({
        image_type: selectedImageType,
        product_name: productDetails.productName,
        product_type: productDetails.productType,
        width_cm: productDetails.widthCm || null,
        length_cm: productDetails.lengthCm || null,
        occasion: productDetails.occasion || null,
        rotation_slot: selectedSlot || null,
      })
      setBuiltPrompt(res.data.prompt, res.data.warnings || [])
      setWarnings(res.data.warnings || [])
    } catch (err) {
      setError('Could not build prompt. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleGenerate = async () => {
    setGenerating(true)
    setFinalPrompt(builtPrompt)
    setGateStatus('PROMPT_APPROVED')
    navigate('/generating')
  }

  const charCount = additionalInstructions.length

  return (
    <div className="min-h-screen">
      <Header showSteps />
      <div className="max-w-2xl mx-auto px-4 py-10">

        <div className="mb-8 text-center">
          <h1 className="section-title text-2xl mb-2">Review Generation Prompt</h1>
          <p className="text-gold text-opacity-50 text-sm">
            Your image will be generated using this prompt. Review and generate.
          </p>
        </div>

        <ErrorMessage message={error} onDismiss={() => setError('')} />

        {loading ? (
          <div className="py-16 flex justify-center">
            <LoadingSpinner message="Building your prompt..." />
          </div>
        ) : (
          <>
            {/* Summary */}
            <div className="card mb-6">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-gold text-opacity-50 text-xs">TYPE</span>
                  <p className="text-gold-pale capitalize">{selectedImageType}</p>
                </div>
                <div>
                  <span className="text-gold text-opacity-50 text-xs">PRODUCT</span>
                  <p className="text-gold-pale">{productDetails.productName}</p>
                </div>
                {selectedSlot && (
                  <>
                    <div>
                      <span className="text-gold text-opacity-50 text-xs">SLOT</span>
                      <p className="text-gold-pale">{selectedSlot} — {slotDetails?.outfit}</p>
                    </div>
                    <div>
                      <span className="text-gold text-opacity-50 text-xs">OCCASION</span>
                      <p className="text-gold-pale">{productDetails.occasion}</p>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Prompt preview */}
            <div className="card mb-6">
              <div className="flex items-center gap-2 mb-4">
                <Eye size={16} className="text-gold" />
                <h3 className="section-title mb-0">Generation Prompt</h3>
              </div>
              <div className="bg-navy-dark rounded-lg p-4 text-gold-pale text-xs
                              leading-relaxed max-h-48 overflow-y-auto font-mono
                              border border-gold border-opacity-15">
                {builtPrompt}
              </div>
              <p className="text-gold text-opacity-30 text-xs mt-2 text-right">
                {builtPrompt.length} / 4000 characters
              </p>
            </div>

            {/* Warnings */}
            {warnings.length > 0 && (
              <div className="flag-banner mb-6">
                <div className="flex items-center gap-2">
                  <AlertCircle size={14} className="text-yellow-400" />
                  <span className="text-yellow-400 text-xs">
                    {warnings.map(w => w.message).join(' ')}
                  </span>
                </div>
              </div>
            )}

            {/* Additional instructions */}
            <div className="card mb-8">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center gap-2 text-gold text-opacity-60
                           hover:text-opacity-100 text-sm transition-opacity"
              >
                <Edit3 size={15} />
                {isEditing ? 'Hide additional instructions' : 'Add additional instructions (optional)'}
              </button>

              {isEditing && (
                <div className="mt-4">
                  <textarea
                    value={additionalInstructions}
                    onChange={e => setAdditionalInstructions(e.target.value.slice(0, 500))}
                    placeholder="e.g. Emphasise the stone detail on the earring centre..."
                    rows={3}
                    className="input-field resize-none"
                  />
                  <div className="flex justify-between mt-1">
                    <p className="text-gold text-opacity-30 text-xs">
                      These will be appended to the prompt
                    </p>
                    <p className={`text-xs ${charCount > 450 ? 'text-yellow-400' : 'text-gold text-opacity-30'}`}>
                      {charCount} / 500
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => navigate(selectedImageType === 'model' ? '/rotation' : '/upload')}
                className="btn-secondary flex-1"
              >
                Back
              </button>
              <button
                onClick={handleGenerate}
                disabled={generating}
                className="btn-primary flex-1 flex items-center justify-center gap-2"
              >
                {generating ? <LoadingSpinner size="sm" /> : '✦'}
                Generate Image
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
