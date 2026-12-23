import { ArrowRight, Handshake } from 'lucide-react'
import art from '../assets/images/hero.webp'

export default function Hero() {
  return (
    <section className="hero wrap">
      <div className="hero__copy">
        <p className="eyebrow"><Handshake size={17} aria-hidden="true" />Business model</p>
        <h1>A business model built to grow together.</h1>
        <p>
          A simple, transparent and creator-friendly model that helps you build your online presence, grow your brand
          and earn with GoWithUs.
        </p>
        <div className="hero__cta">
          <a className="btn btn--solid" href="#plans">See plans</a>
          <a className="btn" href="#how">How it works <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="hero__art">
        <img
          src={art}
          alt="A laptop showing a rising sales chart, with community, shopping cart and video tiles floating around it"
          fetchPriority="high"
        />
      </div>
    </section>
  )
}
