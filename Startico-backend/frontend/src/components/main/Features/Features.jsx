import './index.scss'
import showcase from '../../../assets/showcase-img.png'
import statsIcon from '../../../assets/stats-icon.png'

function Features() {
	return (
		<section className='features'>
			<div className='features-wrapper'>
				<div className='features-image'>
					<img src={showcase} alt='People working' />
					<div className='features-card'>
						<div className='features-card-info'>
							<div className='features-card-value'>86%</div>
							<div className='features-card-text'>Increased in sales</div>
						</div>
						<img src={statsIcon} alt='icon' className='features-card-icon' />
					</div>
				</div>
				<div className='features-content'>
					<div className='features-tag'>Speed</div>
					<h2 className='features-title'>Faster than ever before</h2>
					<p className='features-desc'>
						Morbi tristique cursus diam, at viverra felis malesuada eu. Duis
						iaculis velit ac urna fermentum interdum. Ut auctor vitae nisi eget
						varius. Phasellus rutrum pellentesque lectus pulvinar dapibus aenean
						dui justo, tempus sed odio.
					</p>
					<div className='features-actions'>
						<button className='btn btn-primary'>Get started</button>
						<button className='btn btn-link'>Try for free</button>
					</div>
				</div>
			</div>
		</section>
	)
}

export default Features
