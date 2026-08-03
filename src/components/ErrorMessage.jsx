import { XCircle } from 'lucide-react'

export default function ErrorMessage({ message, onDismiss }) {
  if (!message) return null
  return (
    <div className="border border-red-500 border-opacity-50 bg-red-900 bg-opacity-20
                    rounded-lg p-4 flex items-start gap-3 mb-4">
      <XCircle size={18} className="text-red-400 shrink-0 mt-0.5" />
      <div className="flex-1">
        <p className="text-red-300 text-sm">{message}</p>
      </div>
      {onDismiss && (
        <button onClick={onDismiss} className="text-red-400 hover:text-red-200">
          ✕
        </button>
      )}
    </div>
  )
}
