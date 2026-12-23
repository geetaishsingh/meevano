import PlanButton from './PlanButton.jsx'

export default function ServiceCard({ service, chosen, onToggle, onOpen }) {
  const Icon = service.icon
  return (
    <article className={chosen ? 'card card--chosen' : 'card'}>
      <span className="icon"><Icon size={21} strokeWidth={1.8} aria-hidden="true" /></span>
      <div className="card__body">
        <h3>
          <button className="card__open" onClick={() => onOpen(service)} aria-haspopup="dialog">
            {service.name}
          </button>
        </h3>
        <p>{service.text}</p>
        <PlanButton service={service} chosen={chosen} onToggle={onToggle} />
      </div>
    </article>
  )
}
