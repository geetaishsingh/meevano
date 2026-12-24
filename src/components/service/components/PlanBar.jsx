import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

/** Floating reminder of the plan. Hidden while the enquiry form itself is on screen. */
export default function PlanBar({ count }) {
  const [atForm, setAtForm] = useState(false)

  useEffect(() => {
    const form = document.getElementById('start')
    if (!form) return

    const io = new IntersectionObserver(([e]) => setAtForm(e.isIntersecting), { threshold: 0.1 })
    io.observe(form)
    return () => io.disconnect()
  }, [])

  const show = count > 0 && !atForm
  return (
    <div className={show ? 'bar bar--show' : 'bar'} inert={!show}>
      <span aria-live="polite">{count} {count === 1 ? 'service' : 'services'} in your plan</span>
      <Link to="/start">Review plan</Link>
    </div>
  )
}
