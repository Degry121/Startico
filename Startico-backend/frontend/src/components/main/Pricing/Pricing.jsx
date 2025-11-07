import { useEffect, useState } from 'react'
import './index.scss'
import iconDark from '../../../assets/plan-icon-dark.png'
import iconLight from '../../../assets/plan-icon-light.png'

function Pricing() {
	const [plans, setPlans] = useState([])
	const [activePlan, setActivePlan] = useState(null)
	const [hoveredPlan, setHoveredPlan] = useState(null)

	useEffect(() => {
		fetch('http://localhost:5000/api/price')
			.then(res => res.json())
			.then(data => setPlans(data || []))
			.catch(err => console.error(err))
	}, [])

	return (
		<section className='pricing'>
			<div className='pricing-header'>
				<span className='badge'>Pricing</span>
				<h2>Pricing plans</h2>
				<p>Suspndisse mattis porttitor gravida et malesuada fames.</p>
			</div>

			<div className='pricing-grid'>
				{plans.map(plan => {
					const isActive = activePlan === plan.id
					const isHovered = hoveredPlan === plan.id
					const showDarkIcon = isActive || isHovered

					return (
						<div className='plan-wrap' key={plan.id}>
							<div
								className={`plan-card ${isActive ? 'active' : ''}`}
								onClick={() => setActivePlan(plan.id)}
								onMouseEnter={() => setHoveredPlan(plan.id)}
								onMouseLeave={() => setHoveredPlan(null)}
								role='button'
								tabIndex={0}
								onKeyDown={e => {
									if (e.key === 'Enter') setActivePlan(plan.id)
								}}
							>
								<div className='plan-header'>
									<h3 className='plan-name'>{plan.name}</h3>
									<div className='plan-icon'>
										<img
											src={showDarkIcon ? iconDark : iconLight}
											alt='Plan icon'
										/>
									</div>
								</div>

								<div className='plan-body'>
									<div className='price-row'>
										<div className='price'>
											<span className='price-month'>
												${Number(plan.price_monthly).toFixed(0)}
											</span>
											<span className='per'>/mo</span>
										</div>
										<div className='yearly'>
											or ${Number(plan.price_yearly).toFixed(0)} yearly
										</div>
									</div>

									<div className='divider'></div>

									<h4 className='includes'>Includes:</h4>
									<ul className='features'>
										{Array.isArray(plan.features) &&
											plan.features.map((f, i) => (
												<li key={i} className='feature-item'>
													{f}
												</li>
											))}
									</ul>
								</div>

								<div className='plan-footer'>
									<button className='cta'>Get started</button>
								</div>
							</div>
						</div>
					)
				})}
			</div>
		</section>
	)
}

export default Pricing
