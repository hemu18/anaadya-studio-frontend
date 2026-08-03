import { CheckSquare, Square } from 'lucide-react'
import { CHECKLIST } from '../config/constants'

export default function EvalChecklist({ imageType, checked, onChange }) {
  const items = CHECKLIST[imageType] || []

  const allChecked = items.every(item => checked[item.id])

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="section-title">Quality Checklist</h3>
        <span className={`text-xs font-medium px-2 py-1 rounded ${
          allChecked
            ? 'bg-green-900 bg-opacity-40 text-green-400'
            : 'bg-gold bg-opacity-10 text-gold'
        }`}>
          {items.filter(i => checked[i.id]).length} / {items.length}
        </span>
      </div>
      <p className="text-gold text-opacity-50 text-xs mb-4">
        Tick all items to enable Approve
      </p>
      <div className="space-y-1">
        {items.map((item) => (
          <label key={item.id} className="checklist-item select-none">
            <input
              type="checkbox"
              className="hidden"
              checked={!!checked[item.id]}
              onChange={(e) => onChange(item.id, e.target.checked)}
            />
            {checked[item.id]
              ? <CheckSquare size={18} className="text-gold shrink-0 mt-0.5" />
              : <Square size={18} className="text-gold text-opacity-30 shrink-0 mt-0.5" />
            }
            <span className={`text-sm ${
              checked[item.id] ? 'text-gold' : 'text-gold text-opacity-60'
            }`}>
              {item.label}
            </span>
          </label>
        ))}
      </div>
    </div>
  )
}
