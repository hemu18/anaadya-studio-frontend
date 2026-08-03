import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Download, PlusCircle, FolderOpen } from 'lucide-react'
import Header from '../components/Header'
import ErrorMessage from '../components/ErrorMessage'
import useSessionStore from '../store/sessionStore'
import { api } from '../api/client'

export default function DownloadScreen() {
  const navigate = useNavigate()
  const { downloadUrl, fileName, cloudinaryPath, resetSession } = useSessionStore()

  const [note, setNote] = useState('')
  const [downloaded, setDownloaded] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleDownload = async () => {
    if (!downloadUrl) return
    setLoading(true)
    try {
      // Trigger browser download
      const link = document.createElement('a')
      link.href = downloadUrl
      link.download = fileName || 'anaadya-image.jpg'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      // Confirm with backend
      await api.downloadConfirm({ user_note: note || null })
      setDownloaded(true)
    } catch (err) {
      setError(err.userMessage || 'Download failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleGenerateAnother = () => {
    resetSession()
    navigate('/type')
  }

  return (
    <div className="min-h-screen">
      <Header showSteps />
      <div className="max-w-lg mx-auto px-4 py-10">

        <div className="text-center mb-10">
          {downloaded ? (
            <>
              <div className="text-gold text-6xl mb-4">✓</div>
              <h1 className="section-title text-2xl mb-2">Image Downloaded!</h1>
              <p className="text-gold text-opacity-50 text-sm">
                Your approved image has been saved and logged.
              </p>
            </>
          ) : (
            <>
              <div className="text-gold text-6xl mb-4 shimmer">◈</div>
              <h1 className="section-title text-2xl mb-2">Ready to Download</h1>
              <p className="text-gold text-opacity-50 text-sm">
                Image approved. Download to your device.
              </p>
            </>
          )}
        </div>

        <ErrorMessage message={error} onDismiss={() => setError('')} />

        <div className="card mb-6 space-y-4">
          <div>
            <label className="label">File Name</label>
            <p className="text-gold-pale text-sm font-mono bg-navy-dark
                           rounded-lg px-4 py-3 break-all">
              {fileName || 'anaadya-image.jpg'}
            </p>
          </div>

          {cloudinaryPath && (
            <div>
              <label className="label flex items-center gap-1">
                <FolderOpen size={12} /> Saved To
              </label>
              <p className="text-gold text-opacity-50 text-xs font-mono bg-navy-dark
                             rounded-lg px-4 py-3 break-all">
                {cloudinaryPath}
              </p>
            </div>
          )}

          <div>
            <label className="label">Add a Note (Optional)</label>
            <input
              type="text"
              placeholder="e.g. Great result on second attempt"
              value={note}
              onChange={e => setNote(e.target.value)}
              className="input-field"
            />
          </div>
        </div>

        <div className="space-y-4">
          {!downloaded ? (
            <button
              onClick={handleDownload}
              disabled={loading || !downloadUrl}
              className="btn-primary w-full flex items-center justify-center gap-2 py-4 text-base"
            >
              <Download size={20} />
              {loading ? 'Downloading...' : 'Download Image'}
            </button>
          ) : (
            <div className="bg-green-900 bg-opacity-20 border border-green-500
                            border-opacity-30 rounded-xl p-4 text-center">
              <p className="text-green-400 text-sm font-medium">
                ✓ Downloaded and logged successfully
              </p>
            </div>
          )}

          <button
            onClick={handleGenerateAnother}
            className="btn-secondary w-full flex items-center justify-center gap-2"
          >
            <PlusCircle size={16} />
            Generate Another Image
          </button>
        </div>

        <div className="mt-8 card">
          <h3 className="text-gold text-xs tracking-widest mb-3">NEXT STEPS</h3>
          <ul className="space-y-2 text-sm text-gold text-opacity-60">
            <li>• Save to your Anaadya product asset folder</li>
            <li>• Upload to Shopify product listing</li>
            <li>• Schedule for Instagram post</li>
            <li>• Add to WhatsApp catalogue</li>
          </ul>
        </div>

        <p className="text-center text-gold text-opacity-20 text-xs mt-8">
          HITL GATE 6 — COMPLETE · GENERATION LOGGED
        </p>
      </div>
    </div>
  )
}
