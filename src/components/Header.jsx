import { useNavigate, useLocation } from 'react-router-dom'
import { Home, FileText } from 'lucide-react'

const STEPS = [
  { path: '/type', label: 'Type' },
  { path: '/upload', label: 'Upload' },
  { path: '/rotation', label: 'Style' },
  { path: '/prompt', label: 'Prompt' },
  { path: '/generating', label: 'Generate' },
  { path: '/review', label: 'Review' },
  { path: '/download', label: 'Download' },
]

export default function Header({ showSteps = false, currentStep = null }) {
  const navigate = useNavigate()
  const location = useLocation()

  const currentIdx = STEPS.findIndex(s => s.path === location.pathname)

  return (
    <header className="border-b border-gold border-opacity-20 bg-navy-dark sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-3 hover:opacity-80 transition-opacity"
        >
          <div className="w-8 h-8 rounded-full border border-gold border-opacity-60
                          flex items-center justify-center text-gold text-lg">
            ✦
          </div>
          <div>
            <div className="font-serif text-gold text-lg tracking-widest leading-none">
              ANAADYA
            </div>
            <div className="text-gold text-opacity-60 text-xs tracking-widest">
              STUDIO
            </div>
          </div>
        </button>

        {/* Steps */}
        {showSteps && (
          <div className="hidden md:flex items-center gap-1">
            {STEPS.map((step, i) => (
              <div key={step.path} className="flex items-center">
                <div className={`text-xs px-2 py-1 rounded ${
                  i < currentIdx
                    ? 'text-gold text-opacity-60'
                    : i === currentIdx
                    ? 'text-gold font-semibold bg-gold bg-opacity-10 rounded px-2 py-1'
                    : 'text-gold text-opacity-25'
                }`}>
                  {step.label}
                </div>
                {i < STEPS.length - 1 && (
                  <div className="text-gold text-opacity-20 text-xs mx-1">›</div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Nav icons */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/log')}
            className="text-gold text-opacity-60 hover:text-opacity-100
                       transition-opacity p-2"
            title="Generation Log"
          >
            <FileText size={18} />
          </button>
          <button
            onClick={() => navigate('/')}
            className="text-gold text-opacity-60 hover:text-opacity-100
                       transition-opacity p-2"
            title="Home"
          >
            <Home size={18} />
          </button>
        </div>
      </div>
    </header>
  )
}
