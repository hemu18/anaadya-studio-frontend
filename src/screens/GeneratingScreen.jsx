import { useEffect, useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import ErrorMessage from '../components/ErrorMessage'
import useSessionStore from '../store/sessionStore'
import { api } from '../api/client'

const STEP_ICONS = { complete: '✓', active: '◉', pending: '○' }
const STEP_COLORS = { complete: 'text-gold', active: 'text-gold-light', pending: 'text-gold text-opacity-25' }
const LOTUS_MESSAGES = ['Crafting your image...', 'Applying the Anaadya touch...', 'Bringing the jewellery to life...', 'Almost ready...']

export default function GeneratingScreen() {
  const navigate = useNavigate()
  const { builtPrompt, selectedImageType, productDetails, setVariations, setGateStatus, incrementAttempt } = useSessionStore()
  const [steps, setSteps] = useState([])
  const [lotusIdx, setLotusIdx] = useState(0)
  const [error, setError] = useState('')
  const pollRef = useRef(null)
  const startedRef = useRef(false)

  useEffect(() => {
    if (!startedRef.current) { startedRef.current = true; startGeneration() }
    const t = setInterval(() => setLotusIdx(i => (i + 1) % LOTUS_MESSAGES.length), 3000)
    return () => { clearInterval(t); if (pollRef.current) clearInterval(pollRef.current) }
  }, [])

  const startGeneration = async () => {
    try {
      const res = await api.generate({ prompt: builtPrompt, image_type: selectedImageType, product_name: productDetails.productName, prompt_approved: true })
      const jobId = res.data.job_id
      pollRef.current = setInterval(() => pollJob(jobId), 3000)
    } catch (err) {
      setError(err.userMessage || 'Failed to start generation. Please try again.')
    }
  }

  const pollJob = async (jobId) => {
    try {
      const res = await api.getJobStatus(jobId)
      const data = res.data
      setSteps(data.steps || [])
      if (data.status === 'complete') {
        if (pollRef.current) clearInterval(pollRef.current)
        const mappedVariations = (data.variations || []).map(v => ({
          variation_id: v.variation_id,
          review_url: v.review_url,
          cloudinary_public_id: v.cloudinary_public_id,
        }))
        setVariations(mappedVariations, data.system_flags || [])
        setGateStatus(data.gate_status)
        navigate('/review')
      }
      if (data.status === 'failed') {
        if (pollRef.current) clearInterval(pollRef.current)
        setError(data.user_message || 'Generation failed. Please try again.')
      }
    } catch (err) {
      console.warn('[Poll] Error:', err)
    }
  }

  const handleRetry = () => {
    if (pollRef.current) clearInterval(pollRef.current)
    startedRef.current = false; setSteps([]); setError(''); incrementAttempt()
    startedRef.current = true; startGeneration()
  }

  return (
    <div className="min-h-screen">
      <Header />
      <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
        {error ? (
          <div className="max-w-md w-full text-center">
            <div className="text-gold text-5xl mb-6">⚠</div>
            <ErrorMessage message={error} />
            <div className="flex gap-4 mt-6">
              <button onClick={() => navigate('/prompt')} className="btn-secondary flex-1">Edit Prompt</button>
              <button onClick={handleRetry} className="btn-primary flex-1">Try Again</button>
            </div>
          </div>
        ) : (
          <div className="text-center max-w-sm w-full">
            <div className="text-gold text-7xl mb-6 lotus-spin inline-block">✿</div>
            <h2 className="font-serif text-gold text-xl tracking-wide mb-8">{LOTUS_MESSAGES[lotusIdx]}</h2>
            {steps.length > 0 ? (
              <div className="text-left space-y-3 bg-navy-light rounded-xl p-5 border border-gold border-opacity-20">
                {steps.map((step, i) => (
                  <div key={i} className={`flex items-center gap-3 text-sm transition-all duration-500 ${STEP_COLORS[step.state]}`}>
                    <span className="text-base w-5 text-center shrink-0">{STEP_ICONS[step.state]}</span>
                    <span className={step.state === 'active' ? 'font-semibold shimmer' : ''}>{step.message}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex gap-1 justify-center mt-4">
                {[0,1,2].map(i => <div key={i} className="w-1.5 h-1.5 rounded-full bg-gold animate-bounce" style={{animationDelay:`${i*0.2}s`}}/>)}
              </div>
            )}
            <p className="text-gold text-opacity-25 text-xs mt-6">This may take 1-2 minutes for the first image</p>
          </div>
        )}
      </div>
    </div>
  )
}
