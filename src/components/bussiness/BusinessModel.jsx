import { useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Steps from './components/Steps.jsx'
import Earnings from './components/Earnings.jsx'
import Plans from './components/Plans.jsx'
import Journey from './components/Journey.jsx'
import JoinBanner from './components/JoinBanner.jsx'
import JoinDialog from './components/JoinDialog.jsx'
import Footer from './components/Footer.jsx'

export default function BusinessModel() {
  const [plan, setPlan] = useState(null) // id of the plan being joined, or null while the form is closed
  const join = (id = 'growth') => setPlan(id)

  return (
    <div className="business-model">
      <a className="skip" href="#plans">Skip to plans</a>
      <Header onJoin={() => join()} />
      <main id="top">
        <Hero />
        <Steps />
        <Earnings />
        <Plans onChoose={join} />
        <Journey />
        <JoinBanner onJoin={() => join()} />
      </main>
      <Footer />
      <JoinDialog plan={plan} onPlan={setPlan} onClose={() => setPlan(null)} />
    </div>
  )
}
