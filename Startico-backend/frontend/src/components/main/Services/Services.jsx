import './index.scss'
import productivityImg from '../../../assets/showcase-img.png'
import brainIcon from '../../../assets/brain-icon.png'
import blockIcon from '../../../assets/block-icon.png'
import clockIcon from '../../../assets/clock-icon.png'

function Services() {
	return (
		<section className='services'>
			<div className='services-wrapper'>
				<div className='services-content'>
					<div className='services-tag'>Efficient</div>
					<h2 className='services-title'>Straight to the point</h2>
					<p className='services-desc'>
						Vivamus ante dolor, condimentum eget dignissim vitae, malesuada sed
						urna. Aenean consequat risus tortor, quis porta.
					</p>

					<div className='services-features'>
						<div className='feature'>
							<img src={blockIcon} alt='icon' className='feature-icon' />
							<div className='feature-info'>
								<h4>No meetings</h4>
								<p>
									Porta non eros. Ut finibus viverra neque, sed vestibulum
									tellus volutpat ac cras at massa.
								</p>
							</div>
						</div>
						<div className='feature'>
							<img src={clockIcon} alt='icon' className='feature-icon' />
							<div className='feature-info'>
								<h4>24/7 customer support</h4>
								<p>
									Praesent consequat erat in orci lobortis, in accumsan orci
									vestibulum nam et dictum.
								</p>
							</div>
						</div>
					</div>

					<div className='services-actions'>
						<button className='btn btn-primary'>Get started</button>
						<button className='btn btn-link'>Try for free</button>
					</div>
				</div>

				<div className='services-image'>
					<img src={productivityImg} alt='Person working' />
					<div className='services-card'>
						<div className='services-card-info'>
							<div className='services-card-value'>74%</div>
							<div className='services-card-text'>
								Increased in productivity
							</div>
						</div>
						<img src={brainIcon} alt='icon' className='services-card-icon' />
					</div>
				</div>
			</div>
		</section>
	)
}

export default Services
