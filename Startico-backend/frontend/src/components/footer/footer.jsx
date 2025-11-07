import { useState } from 'react'
import './footer.scss'
import logo from '../../assets/logo-light.png'
import icon from '../../assets/icon-cocial.png'

function Footer() {
	const [email, setEmail] = useState('')
	const [done, setDone] = useState(false)

	const handleSubscribe = async () => {
		if (!email) return
		const res = await fetch('http://localhost:5000/api/subscribe', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ email }),
		})
		if (res.ok) setDone(true)
	}

	return (
		<footer>
			<div className='footer-top'>
				<h4>Stay up to date with the latest news from the Startup world!</h4>
				<p>
					Etiam volutpat ligula nec orci egestas, at porta massa tempor. Proin
					rutrum, purus in convallis pharetra, risus leo sagittis.
				</p>
				<div className='footer-input'>
					<input
						type='email'
						placeholder='Enter your email'
						value={email}
						onChange={e => setEmail(e.target.value)}
						required
					/>
					<button type='button' onClick={handleSubscribe}>
						Subscribe
					</button>
				</div>
				{done && <p>Thank you for subscribing!</p>}
				<p>
					By clicking Subscribe you're confirming that you agree with our Terms
					and Conditions.
				</p>
			</div>
			{/* остальной footer ниже */}
			<div className='footer-bottom'>
				<div className='footer-bottom-bottom'>
					<div className='bottom-1'>
						<img src={logo} />
						<p>Address:</p>
						<p>Level 1, 12 Nikola Tesla street, Niš, Serbia</p>
						<p>Contact:</p>
						<p>1800 123 4567</p>
						<p>info@startico.io</p>
					</div>
					<div className='bottom-1'>
						<p>Pages</p>
						<p>Home v1</p>
						<p>Home v2</p>
						<p>Home v3</p>
						<p>About v1</p>
						<p>About v2</p>
						<p>About v3</p>
						<p>Contact v1</p>
						<p>Contact v2</p>
						<p>Contact v3</p>
						<p>Blog</p>
						<p>Pricing</p>
						<p>Log in</p>
						<p>Sign up</p>
					</div>
					<div className='bottom-1'>
						<p>CMS pages</p>
						<p>Blog Post</p>
						<p>Blog Categories</p>
					</div>
					<div className='bottom-1'>
						<p>Utility pages</p>
						<p>Style guide</p>
						<p>Licenses</p>
						<p>Changelog</p>
						<p>404</p>
						<p>Password</p>
					</div>
				</div>
				<div className='footer-bottom-top'>
					<p>© Startico by Minima Square Powered by Webflow</p>
					<img src={icon} />
				</div>
			</div>
		</footer>
	)
}

export default Footer
