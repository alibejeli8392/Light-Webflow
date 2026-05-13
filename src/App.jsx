import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import PricingSection from './components/PricingSection.jsx'
import WhatWeDo from './components/WhatWeDo.jsx'

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#EEF2FF]">
      <div className="mx-auto max-w-[1216px] px-4 md:px-8">
        <Header />
        <Hero />
      </div>
      <WhatWeDo />
      <PricingSection />
    </div>
  )
}

export default App
