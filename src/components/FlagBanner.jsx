import { AlertTriangle, CheckCircle } from 'lucide-react'

export default function FlagBanner({ flags, acknowledged, onAcknowledge }) {
  if (!flags || flags.length === 0) return null

  return (
    <div className="flag-banner">
      <div className="flex items-center gap-2 mb-3">
        <AlertTriangle size={16} className="text-yellow-400" />
        <span className="text-yellow-400 text-sm font-semibold">
          System Flags — Please Review
        </span>
      </div>
      <div className="space-y-2">
        {flags.map((flag, i) => (
          <div key={i} className="flex items-start gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-2 shrink-0" />
            <p className="text-yellow-200 text-sm">{flag.message}</p>
          </div>
        ))}
      </div>
      <label className="flex items-center gap-3 mt-4 cursor-pointer">
        <input
          type="checkbox"
          checked={acknowledged}
          onChange={(e) => onAcknowledge(e.target.checked)}
          className="hidden"
        />
        {acknowledged
          ? <CheckCircle size={18} className="text-green-400" />
          : <div className="w-[18px] h-[18px] border border-yellow-400 rounded" />
        }
        <span className="text-yellow-200 text-sm">
          I have reviewed these flags and verified the image
        </span>
      </label>
    </div>
  )
}
