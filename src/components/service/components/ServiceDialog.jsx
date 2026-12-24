import { useEffect, useRef } from 'react'
import { CircleCheck } from 'lucide-react'
import PlanButton from './PlanButton.jsx'

export default function ServiceDialog({ service, chosen, onToggle, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    if (service) ref.current.showModal()
    else if (ref.current.open) ref.current.close()
  }, [service])

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {service && (
        <div className="dialog__in">
          <img src={service.image} alt="" />
          <div className="dialog__body">
            <h2 id="dialog-title">{service.name}</h2>
            <p>{service.text}</p>
            <h3>What’s included</h3>
            <ul>
              {service.includes.map((x) => (
                <li key={x}><CircleCheck size={18} aria-hidden="true" />{x}</li>
              ))}
            </ul>
            <div className="dialog__cta">
              <PlanButton service={service} chosen={chosen} onToggle={onToggle} />
              <button className="text-btn" onClick={onClose}>Close</button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
