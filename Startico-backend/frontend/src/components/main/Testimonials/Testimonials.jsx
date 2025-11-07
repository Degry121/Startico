import { useEffect, useState } from 'react'
import './index.scss'
import user1 from '../../../assets/user1.png'
import user2 from '../../../assets/user2.png'
import user3 from '../../../assets/user3.png'
import user4 from '../../../assets/user4.png'
import user5 from '../../../assets/user5.png'
import user6 from '../../../assets/user6.png'
import user7 from '../../../assets/user7.png'
import user8 from '../../../assets/user8.png'
import user9 from '../../../assets/user9.png'

const avatars = {
	'user1.png': user1,
	'user2.png': user2,
	'user3.png': user3,
	'user4.png': user4,
	'user5.png': user5,
	'user6.png': user6,
	'user7.png': user7,
	'user8.png': user8,
	'user9.png': user9,
}

function Testimonials() {
	const [testimonials, setTestimonials] = useState([])

	useEffect(() => {
		fetch('http://localhost:5000/api/reviews')
			.then(res => res.json())
			.then(data => setTestimonials(data))
			.catch(err => console.error('Ошибка загрузки отзывов:', err))
	}, [])

	return (
		<section className='testimonials'>
			<div className='testimonials-header'>
				<h2>A words from our customers</h2>
				<p>
					Eu turpis vel, maximus condimentum turpis faucibus dictum accumsan.
				</p>
			</div>

			<div className='testimonials-grid'>
				{testimonials.map(item => (
					<div className='testimonial-card' key={item.id}>
						<div className='stars'>{'★★★★★'}</div>
						<p className='testimonial-text'>"{item.text}"</p>
						<div className='testimonial-author'>
							<img src={avatars[item.img]} alt={item.name} />
							<div>
								<h4>{item.name}</h4>
								<span>{item.role}</span>
							</div>
						</div>
					</div>
				))}
			</div>
		</section>
	)
}

export default Testimonials
