import { ArrowRight } from 'lucide-react'
import art from '../assets/images/cta.webp'

export default function JoinBanner({ onJoin }) {
  return (
    <section className="banner wrap">
      <img src={art} alt="" loading="lazy" />
      <div>
        <h2>Build your online presence with GoWithUs</h2>
        <p>Get your personal website, access powerful tools and grow your brand with a clear, transparent business model.</p>
      </div>
      <button className="btn" onClick={onJoin}>Join GoWithUs <ArrowRight size={17} aria-hidden="true" /></button>
    </section>
  )
}
