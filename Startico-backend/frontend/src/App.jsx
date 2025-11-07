import './App.css'
import Nav from './components/nav/nav'
import Hero from './components/hero/hero'
import Features from './components/main/features/features'
import About from './components/main/about/about'
import Services from './components/main/services/services'
import Testimonials from './components/main/testimonials/testimonials'
import Pricing from './components/main/pricing/pricing'
import Cta from './components/main/cta/cta'
import Footer from './components/footer/footer'

function App() {
	return (
		<>
			<Nav />
			<Hero />
			<Features />
			<About />
			<Services />
			<Testimonials />
			<Pricing />
			<Cta />
			<Footer />
		</>
	)
}

export default App
