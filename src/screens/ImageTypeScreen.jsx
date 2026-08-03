import { useNavigate } from 'react-router-dom'
import { Image, Users, Ruler } from 'lucide-react'
import Header from '../components/Header'
import useSessionStore from '../store/sessionStore'

const TYPES = [
  {
    key: 'catalog',
    Icon: Image,
    label: 'Catalog Image',
    description: 'Product on elegant surface with curated props. Perfect for listings.',
    example: 'Earrings on brass stand with jasmine and marble background',
  },
  {
    key: 'model',
    Icon: Users,
    label: 'Model Image',
    description: 'Jewellery worn by AI-generated Indian model. Brings the piece to life.',
    example: 'Lady in Kanjivaram saree wearing necklace — festive backdrop',
  },
  {
    key: 'dimension',
    Icon: Ruler,
    label: 'Dimension Image',
    description: 'Clean product shot with measurements annotated. For catalogue sheets.',
    example: 'Earrings on white background with W × L labels',
  },
]

export default function ImageTypeScreen() {
  const navigate = useNavigate()
  const { selectedImageType, setImageType } = useSessionStore()

  const handleSelect = (type) => {
    setImageType(type)
  }

  const handleNext = () => {
    if (selectedImageType) navigate('/upload')
  }

  return (
    <div className="min-h-screen">
      <Header showSteps currentStep="type" />
      <div className="max-w-3xl mx-auto px-4 py-10">

        <div className="mb-10 text-center">
          <h1 className="section-title text-2xl mb-2">What would you like to create?</h1>
          <p className="text-gold text-opacity-50 text-sm">
            Select the type of image for this product
          </p>
        </div>

        <div className="space-y-4 mb-10">
          {TYPES.map(({ key, Icon, label, description, example }) => (
            <button
              key={key}
              onClick={() => handleSelect(key)}
              className={`w-full text-left p-6 rounded-xl border transition-all duration-200
                ${selectedImageType === key
                  ? 'border-gold bg-gold bg-opacity-10 shadow-lg shadow-gold shadow-opacity-10'
                  : 'border-gold border-opacity-20 hover:border-opacity-50 hover:bg-navy-light'
                }`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${
                  selectedImageType === key
                    ? 'bg-gold text-navy-dark'
                    : 'bg-navy-dark text-gold text-opacity-60'
                }`}>
                  <Icon size={22} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className={`font-semibold ${
                      selectedImageType === key ? 'text-gold' : 'text-gold-pale'
                    }`}>
                      {label}
                    </h3>
                    {selectedImageType === key && (
                      <span className="text-xs text-gold bg-gold bg-opacity-20
                                       px-2 py-0.5 rounded">Selected</span>
                    )}
                  </div>
                  <p className="text-gold text-opacity-60 text-sm mb-2">{description}</p>
                  <p className="text-gold text-opacity-35 text-xs italic">e.g. {example}</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="flex gap-4">
          <button onClick={() => navigate('/')} className="btn-secondary flex-1">
            Back
          </button>
          <button
            onClick={handleNext}
            disabled={!selectedImageType}
            className="btn-primary flex-1"
          >
            Next — Upload Jewellery Photo
          </button>
        </div>
      </div>
    </div>
  )
}
