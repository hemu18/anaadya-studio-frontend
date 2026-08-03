import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDropzone } from 'react-dropzone'
import { Upload, X } from 'lucide-react'
import Header from '../components/Header'
import ErrorMessage from '../components/ErrorMessage'
import LoadingSpinner from '../components/LoadingSpinner'
import useSessionStore from '../store/sessionStore'
import { api } from '../api/client'
import { PRODUCT_TYPES, OCCASIONS, IMAGE_TYPES } from '../config/constants'

export default function UploadScreen() {
  const navigate = useNavigate()
  const {
    selectedImageType, uploadedFile, uploadPreview,
    productDetails, setUploadedFile, setProductDetails,
    setSessionToken, setGateStatus,
  } = useSessionStore()

  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState('')
  const [details, setDetails] = useState(productDetails)

  const typeConfig = IMAGE_TYPES[selectedImageType] || {}

  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    setApiError('')
    if (rejectedFiles.length > 0) {
      setErrors(prev => ({ ...prev, file: 'Please upload a JPG, PNG, or WEBP image under 10MB' }))
      return
    }
    const file = acceptedFiles[0]
    const reader = new FileReader()
    reader.onload = (e) => {
      setUploadedFile(file, e.target.result)
      setErrors(prev => { const n = { ...prev }; delete n.file; return n })
    }
    reader.readAsDataURL(file)
  }, [setUploadedFile])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/jpeg': [], 'image/png': [], 'image/webp': [] },
    maxSize: 10 * 1024 * 1024,
    multiple: false,
  })

  const updateField = (field, value) => {
    setDetails(prev => ({ ...prev, [field]: value }))
    setErrors(prev => { const n = { ...prev }; delete n[field]; return n })
  }

  const validate = () => {
    const errs = {}
    if (!uploadedFile) errs.file = 'Please upload a jewellery image'
    if (!details.productName.trim()) errs.productName = 'Please enter the product name'
    if (!details.productType) errs.productType = 'Please select the product type'
    if (typeConfig.requiresDimensions) {
      if (!details.widthCm) errs.widthCm = 'Please enter width in cm'
      if (!details.lengthCm) errs.lengthCm = 'Please enter length in cm'
    }
    if (typeConfig.requiresOccasion && !details.occasion) {
      errs.occasion = 'Please select the occasion'
    }
    return errs
  }

  const handleNext = async () => {
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }

    setLoading(true)
    setApiError('')
    setProductDetails(details)

    try {
      const formData = new FormData()
      formData.append('image', uploadedFile)
      formData.append('image_type', selectedImageType)
      formData.append('product_name', details.productName)
      formData.append('product_type', details.productType)
      if (details.widthCm) formData.append('width_cm', details.widthCm)
      if (details.lengthCm) formData.append('length_cm', details.lengthCm)
      if (details.occasion) formData.append('occasion', details.occasion)

      const res = await api.validate(formData)
      setSessionToken(res.data.session_token)
      setGateStatus(res.data.gate_status)

      if (typeConfig.requiresRotation) {
        navigate('/rotation')
      } else {
        navigate('/prompt')
      }
    } catch (err) {
      setApiError(err.userMessage || 'Validation failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen">
      <Header showSteps />
      <div className="max-w-2xl mx-auto px-4 py-10">

        <div className="mb-8 text-center">
          <h1 className="section-title text-2xl mb-2">Upload Jewellery Photo</h1>
          <p className="text-gold text-opacity-50 text-sm">
            Upload a clear photo of your jewellery and enter product details
          </p>
        </div>

        <ErrorMessage message={apiError} onDismiss={() => setApiError('')} />

        {/* Upload Zone */}
        <div className="mb-6">
          <label className="label">Jewellery Photo *</label>
          {uploadPreview ? (
            <div className="relative">
              <img
                src={uploadPreview}
                alt="Uploaded jewellery"
                className="w-full h-64 object-contain bg-navy-dark rounded-xl
                           border border-gold border-opacity-30"
              />
              <button
                onClick={() => setUploadedFile(null, null)}
                className="absolute top-3 right-3 bg-navy-dark border border-gold
                           border-opacity-40 rounded-full p-1.5 text-gold
                           hover:text-gold-light transition-colors"
              >
                <X size={14} />
              </button>
              <div className="mt-2 text-gold text-opacity-50 text-xs text-center">
                ✓ {uploadedFile?.name}
              </div>
            </div>
          ) : (
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer
                          transition-all duration-200
                          ${isDragActive
                            ? 'border-gold bg-gold bg-opacity-10'
                            : 'border-gold border-opacity-30 hover:border-opacity-60 hover:bg-navy-light'
                          }`}
            >
              <input {...getInputProps()} />
              <Upload size={32} className="text-gold text-opacity-40 mx-auto mb-3" />
              <p className="text-gold-pale text-sm mb-1">
                {isDragActive ? 'Drop the image here' : 'Drag & drop or click to upload'}
              </p>
              <p className="text-gold text-opacity-40 text-xs">
                JPG, PNG, WEBP · Max 10MB · Min 800×800px
              </p>
            </div>
          )}
          {errors.file && <p className="text-red-400 text-xs mt-2">{errors.file}</p>}
        </div>

        {/* Product Details */}
        <div className="card space-y-5">
          <h3 className="section-title">Product Details</h3>

          <div>
            <label className="label">Product Name *</label>
            <input
              type="text"
              placeholder="e.g. Peacock Jhumka"
              value={details.productName}
              onChange={e => updateField('productName', e.target.value)}
              className="input-field"
            />
            {errors.productName && <p className="text-red-400 text-xs mt-1">{errors.productName}</p>}
          </div>

          <div>
            <label className="label">Product Type *</label>
            <select
              value={details.productType}
              onChange={e => updateField('productType', e.target.value)}
              className="select-field"
            >
              <option value="">Select type...</option>
              {PRODUCT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            {errors.productType && <p className="text-red-400 text-xs mt-1">{errors.productType}</p>}
          </div>

          {typeConfig.requiresDimensions && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Width (cm) *</label>
                <input
                  type="number"
                  step="0.1"
                  placeholder="e.g. 2.0"
                  value={details.widthCm}
                  onChange={e => updateField('widthCm', e.target.value)}
                  className="input-field"
                />
                {errors.widthCm && <p className="text-red-400 text-xs mt-1">{errors.widthCm}</p>}
              </div>
              <div>
                <label className="label">Length (cm) *</label>
                <input
                  type="number"
                  step="0.1"
                  placeholder="e.g. 5.0"
                  value={details.lengthCm}
                  onChange={e => updateField('lengthCm', e.target.value)}
                  className="input-field"
                />
                {errors.lengthCm && <p className="text-red-400 text-xs mt-1">{errors.lengthCm}</p>}
              </div>
            </div>
          )}

          {typeConfig.requiresOccasion && (
            <div>
              <label className="label">Occasion *</label>
              <select
                value={details.occasion}
                onChange={e => updateField('occasion', e.target.value)}
                className="select-field"
              >
                <option value="">Select occasion...</option>
                {OCCASIONS.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
              {errors.occasion && <p className="text-red-400 text-xs mt-1">{errors.occasion}</p>}
            </div>
          )}
        </div>

        <div className="flex gap-4 mt-8">
          <button onClick={() => navigate('/type')} className="btn-secondary flex-1">
            Back
          </button>
          <button
            onClick={handleNext}
            disabled={loading}
            className="btn-primary flex-1 flex items-center justify-center gap-2"
          >
            {loading ? <LoadingSpinner size="sm" /> : null}
            {loading ? 'Validating...' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  )
}
