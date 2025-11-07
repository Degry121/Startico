import './index.scss'
import partner1 from '../../assets/partner-logo-1.png'
import partner2 from '../../assets/partner-logo-2.png'
import partner3 from '../../assets/partner-logo-3.png'
import partner4 from '../../assets/partner-logo-4.png'
import heroImg from '../../assets/hero-bg.png'

function Hero() {
	return (
		<header className='hero-section'>
			<div className='hero'>
				<div className='hero-content'>
					<h1>Head start your business today!</h1>
					<p>
						Consectetur adipiscing elit. Integer sagittis quam magna, quis
						sollicitudin lorem ornare ut. Nullas et scelerisque mauris.
					</p>
					<div className='hero-buttons'>
						<button className='btn-primary'>Get started</button>
						<button className='btn-link'>Try for free →</button>
					</div>
					<div className='hero-partners'>
						<img src={partner1} alt='logo' />
						<img src={partner2} alt='logo' />
						<img src={partner3} alt='logo' />
						<img src={partner4} alt='logo' />
					</div>
				</div>
			</div>

			<div className='hero-image'>
				<img src={heroImg} alt='Business introduction' />
				<button className='btn-video'>Watch Introduction</button>
			</div>
		</header>
	)
}

export default Hero
