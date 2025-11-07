import './index.scss'
import benefit1 from '../../../assets/benefit-icon-1.png'
import benefit2 from '../../../assets/benefit-icon-2.png'
import benefit3 from '../../../assets/benefit-icon-3.png'

function About() {
	return (
		<section className='about'>
			<div className='about-wrapper'>
				<h2 className='about-title'>
					Building your very own Startup has never been simpler
				</h2>
				<p className='about-subtitle'>
					Aenean dui justo, tempus sed odio ut, convallis accumsan nunc.
					Phasellus mauris sem, porta eu turpis vel, maximus condimentum turpis.
				</p>
				<div className='about-cards'>
					<div className='about-card'>
						<img
							src={benefit1}
							alt='Better results'
							className='about-card-icon'
						/>
						<h3 className='about-card-title'>Better results</h3>
						<p className='about-card-text'>
							Vestibulum posuere odio id purus maximus, vel condimentum nunc
							tincidunt. Duis sit amet vulputate.
						</p>
					</div>
					<div className='about-card'>
						<img
							src={benefit2}
							alt='Less paper work'
							className='about-card-icon'
						/>
						<h3 className='about-card-title'>Less paper work</h3>
						<p className='about-card-text'>
							Duis convallis eros eu dolor posuere, at amet mollis turpis
							elementum. Aliquam ut sapien enim.
						</p>
					</div>
					<div className='about-card'>
						<img src={benefit3} alt='More profit' className='about-card-icon' />
						<h3 className='about-card-title'>More profit</h3>
						<p className='about-card-text'>
							Donec tincidunt est pellentesque, ullamcorper quam sed, aliquam
							eros. Proin finibus luctus nisi.
						</p>
					</div>
				</div>
				<div className='about-actions'>
					<button className='btn btn-primary'>Get started</button>
					<button className='btn btn-link'>Try for free</button>
				</div>
			</div>
		</section>
	)
}

export default About
