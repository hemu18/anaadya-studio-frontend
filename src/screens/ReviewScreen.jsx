import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, X, RefreshCw, ZoomIn } from 'lucide-react'
import Header from '../components/Header'
import EvalChecklist from '../components/EvalChecklist'
import FlagBanner from '../components/FlagBanner'
import ErrorMessage from '../components/ErrorMessage'
import useSessionStore from '../store/sessionStore'
import { api } from '../api/client'

export default function ReviewScreen() {
  const navigate = useNavigate()
  const {
    variations, systemFlags, selectedImageType, uploadPreview,
    selectedVariation, setSelectedVariation, setDownloadInfo, setGateStatus,
    productDetails, slotDetails, selectedSlot,
  } = useSessionStore()

  const [checklist, setChecklist] = useState({})
  const [flagsAcknowledged, setFlagsAcknowledged] = useState(false)
  const [showRejectModal, setShowRejectModal] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [zoomed, setZoomed] = useState(false)

  const hasFlags = systemFlags && systemFlags.length > 0
  const allChecked = variations.length > 0 && (
    Object.keys(checklist).length ===
    (selectedImageType === 'catalog' ? 7 : selectedImageType === 'model' ? 10 : 6) &&
    Object.values(checklist).every(Boolean)
  )
  const canApprove = allChecked && (!hasFlags || flagsAcknowledged)

  const handleCheckItem = (id, value) => {
    setChecklist(prev => ({ ...prev, [id]: value }))
  }

  const handleApprove = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await api.approve({
        selected_variation_id: selectedVariation + 1,
        checklist_complete: true,
        flags_acknowledged: hasFlags ? flagsAcknowledged : true,
      })
      setDownloadInfo(res.data.download_url, res.data.file_name, res.data.cloudinary_path)
      setGateStatus(res.data.gate_status)
      navigate('/download')
    } catch (err) {
      setError(err.userMessage || 'Approval failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleReject = async (retryAction) => {
    setShowRejectModal(false)
    try {
      await api.reject({
        rejection_reason: 'User rejected output',
        retry_action: retryAction,
      })
    } catch (e) {}
    if (retryAction === 'edit_prompt') {
      navigate('/prompt')
    } else {
      navigate('/generating')
    }
  }

  const currentVariation = variations && variations.length > 0 ? variations[selectedVariation] : null

  return (
    <div className="min-h-screen">
      <Header showSteps />
      <div className="max-w-5xl mx-auto px-4 py-8">

        <div className="mb-6 text-center">
          <h1 className="section-title text-2xl mb-1">Review Generated Image</h1>
          <p className="text-gold text-opacity-50 text-sm">
            Complete the checklist and approve to download
          </p>
        </div>

        <ErrorMessage message={error} onDismiss={() => setError('')} />

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Original */}
          <div>
            <label className="label mb-3 block">Original Upload</label>
            <div className="rounded-xl overflow-hidden border border-gold border-opacity-20 bg-navy-dark">
              <img
                src={uploadPreview}
                alt="Original"
                className="w-full h-72 object-contain"
              />
            </div>
            <p className="text-gold text-opacity-40 text-xs mt-2 text-center">
              Your uploaded jewellery photo
            </p>
          </div>

          {/* Generated */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="label mb-0">Generated Image</label>
              {variations.length > 1 && (
                <div className="flex gap-2">
                  {variations.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedVariation(i)}
                      className={`text-xs px-3 py-1 rounded border transition-colors ${
                        selectedVariation === i
                          ? 'border-gold bg-gold text-navy-dark'
                          : 'border-gold border-opacity-30 text-gold'
                      }`}
                    >
                      V{i + 1}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div
              className="rounded-xl overflow-hidden border border-gold border-opacity-20
                         bg-navy-dark relative group cursor-pointer"
              onClick={() => setZoomed(true)}
            >
              {currentVariation?.review_url ? (
                <img
                  src={currentVariation.review_url}
                  alt="Generated"
                  className="w-full h-72 object-contain"
                />
              ) : (
                <div className="h-72 flex items-center justify-center text-gold text-opacity-30">
                  No image available
                </div>
              )}
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20
                              transition-all flex items-center justify-center">
                <ZoomIn size={24} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
            <p className="text-gold text-opacity-30 text-xs mt-2 text-center">
              ⚠ Watermark will be removed after download
            </p>
          </div>
        </div>

        {/* Zoom modal */}
        {zoomed && currentVariation?.review_url && (
          <div
            className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
            onClick={() => setZoomed(false)}
          >
            <img
              src={currentVariation.review_url}
              alt="Zoomed"
              className="max-w-full max-h-full object-contain rounded-xl"
            />
          </div>
        )}

        {/* Flags */}
        <FlagBanner
          flags={systemFlags}
          acknowledged={flagsAcknowledged}
          onAcknowledge={setFlagsAcknowledged}
        />

        {/* Checklist */}
        <div className="mb-8">
          <EvalChecklist
            imageType={selectedImageType}
            checked={checklist}
            onChange={handleCheckItem}
          />
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <button
            onClick={() => setShowRejectModal(true)}
            className="btn-danger flex-1 flex items-center justify-center gap-2"
          >
            <X size={16} /> Reject
          </button>
          <button
            onClick={() => navigate('/generating')}
            className="btn-secondary flex-1 flex items-center justify-center gap-2"
          >
            <RefreshCw size={16} /> Regenerate
          </button>
          <button
            onClick={handleApprove}
            disabled={!canApprove || loading}
            className="btn-primary flex-1 flex items-center justify-center gap-2"
          >
            <Check size={16} />
            {loading ? 'Approving...' : 'Approve & Download'}
          </button>
        </div>

        {!canApprove && (
          <p className="text-gold text-opacity-40 text-xs text-center mt-3">
            Complete all checklist items to enable Approve
          </p>
        )}
      </div>

      {/* Reject Modal */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4">
          <div className="card max-w-sm w-full">
            <h3 className="section-title mb-2">Reject This Image?</h3>
            <p className="text-gold text-opacity-60 text-sm mb-6">
              What would you like to do next?
            </p>
            <div className="space-y-3">
              <button
                onClick={() => handleReject('edit_prompt')}
                className="btn-secondary w-full"
              >
                ✏️ Edit prompt and regenerate
              </button>
              <button
                onClick={() => handleReject('regenerate_as_is')}
                className="btn-secondary w-full"
              >
                🔄 Regenerate without changes
              </button>
              <button
                onClick={() => setShowRejectModal(false)}
                className="w-full text-gold text-opacity-50 text-sm py-2
                           hover:text-opacity-80 transition-opacity"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
