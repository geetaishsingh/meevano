import { ArrowRight, CircleCheck, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import art from '../assets/images/hero.webp'

export default function Hero() {
  return (
    <section className="hero wrap">
      <div className="hero__copy">
        <p className="eyebrow"><Sparkles size={16} aria-hidden="true" />Our services</p>
        <h1>Complete digital solutions for creators and brands.</h1>
        <p>Everything you need to build, manage, grow and monetize your online presence, all in one place.</p>
        <div className="hero__cta">
          <Link className="btn btn--solid" to="/services">See services</Link>
          <Link className="btn" to="/start">Talk to us <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </div>
      <div className="hero__art">
        <img src={art} alt="A laptop showing a growth chart, with a shield, a gear, a globe and a shopping bag around it" fetchPriority="high" />
        <div className="hero__note">
          <CircleCheck size={20} aria-hidden="true" />
          <div><strong>One team, one plan</strong><span>Website, hosting, security and growth</span></div>
        </div>
      </div>
    </section>
  )
}
