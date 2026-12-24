import { Check, Plus } from 'lucide-react'

export default function PlanButton({ service, chosen, onToggle }) {
  return (
    <button className="plan-btn" aria-pressed={chosen} aria-label={`${service.name}: in my plan`} onClick={() => onToggle(service.id)}>
      {chosen ? <Check size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
      {chosen ? 'In your plan' : 'Add to plan'}
    </button>
  )
}
