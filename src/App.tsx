
import { Workflow } from "lucide-react"
import FeatureSection from "./components/FeatureSection"
import Hero from "./components/Hero"
import Navbar from "./components/Navbar"
import WorkflowSection from './components/WorkflowSection'
import Pricing from "./components/Pricing"
import Testimonials from "./components/Testimonials"
import Footer from "./components/Footer"
// import { Feature } from './components/FeatureSection'

const App = () => {
  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto pt-13 px-6">
        <Hero/>
        <FeatureSection/>
        <WorkflowSection/>
        <Pricing />
        <Testimonials />
        <Footer />
      </div>
    </>
    
  )
}

export default App
