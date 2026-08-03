import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import ErrorMessage from '../components/ErrorMessage'
import useSessionStore from '../store/sessionStore'
import { api } from '../api/client'

const MESSAGES = [
  'Crafting your image...',
  'Applying the Anaadya touch...',
  'Bringing the jewellery to life...',
  'Almost ready...',
]

export default function GeneratingScreen() {
  const navigate = useNavigate()
  const {
    builtPrompt, selectedImageType, productDetails,
    setVariations, setGateStatus, attemptNumber, incrementAttempt,
  } = useSessionStore()

  const [msgIdx, setMsgIdx] = useState(0)
  const [error, setError] = useState('')
  const [seconds, setSeconds] = useState(60)

  useEffect(() => {
    generate()
    const msgTimer = setInterval(() => setMsgIdx(i => (i + 1) % MESSAGES.length), 3000)
    const secTimer = setInterval(() => setSeconds(s => Math.max(0, s - 1)), 1000)
    return () => { clearInterval(msgTimer); clearInterval(secTimer) }
  }, [])

  const generate = async () => {
    try {
      const res = await api.generate({
        prompt: builtPrompt,
        image_type: selectedImageType,
        product_name: productDetails.productName,
        prompt_approved: true,
      })
      setVariations(res.data.variations, res.data.system_flags)
      setGateStatus(res.data.gate_status)
      navigate('/review')
    } catch (err) {
      setError(err.userMessage || 'Generation failed. Please try again.')
    }
  }

  const handleRetry = () => {
    incrementAttempt()
    setError('')
    setSeconds(60)
    generate()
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
              <button onClick={() => navigate('/prompt')} className="btn-secondary flex-1">
                Edit Prompt
              </button>
              <button onClick={handleRetry} className="btn-primary flex-1">
                Try Again
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center">
            {/* Animated lotus */}
            <div className="text-gold text-7xl mb-8 lotus-spin inline-block">✿</div>
            <h2 className="font-serif text-gold text-2xl tracking-wide mb-3">
              {MESSAGES[msgIdx]}
            </h2>
            <p className="text-gold text-opacity-40 text-sm mb-2">
              Estimated time: ~{seconds}s
            </p>
            <p className="text-gold text-opacity-25 text-xs">
              Generating 2 variations for you to choose from
            </p>
            <div className="mt-8 flex gap-1 justify-center">
              {[0,1,2].map(i => (
                <div key={i}
                     className="w-1.5 h-1.5 rounded-full bg-gold animate-bounce"
                     style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
