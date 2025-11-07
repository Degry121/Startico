import './index.scss'
import article1 from '../../../assets/article-img-1.png'
import article2 from '../../../assets/article-img-2.png'
import article3 from '../../../assets/article-img-3.png'

function Cta() {
	return (
		<section className='cta'>
			<div className='cta-header'>
				<span className='badge'>Blog</span>
				<h3>Our latest blogs</h3>
				<p>Accumsan semper euismod dolor vitae metus.</p>
			</div>

			<div className='cta-grid'>
				<div className='blog-card'>
					<div className='blog-img'>
						<img src={article1} alt='Top 10 mistakes startups in 2022' />
					</div>
					<div className='blog-content'>
						<div className='meta'>
							<span className='tag'>Business</span>
							<span className='time'>7 min read</span>
						</div>
						<h3 className='title'>
							Top 10 mistakes startups in 2022 make and how to avoid them
						</h3>
						<p className='desc'>
							Ipsum nostrum nihil. Veniam sit eius sed non accusamus ut
							officiis. Eligendi impedit rerum et beatae itaque corrupti.
						</p>
						<a href='#' className='readmore'>
							Read more
						</a>
					</div>
				</div>

				<div className='blog-card'>
					<div className='blog-img'>
						<img
							src={article2}
							alt='How many participants for a new hire interview'
						/>
					</div>
					<div className='blog-content'>
						<div className='meta'>
							<span className='tag'>Business</span>
							<span className='time'>11 min read</span>
						</div>
						<h3 className='title'>
							How many participants for a new hire interview
						</h3>
						<p className='desc'>
							Et ad placeat quo rerum earum. Est est ea perspiciatis facere
							voluptas qui sit exercitationem autem.
						</p>
						<a href='#' className='readmore'>
							Read more
						</a>
					</div>
				</div>

				<div className='blog-card'>
					<div className='blog-img'>
						<img
							src={article3}
							alt='Two business tools that have made my job easier'
						/>
					</div>
					<div className='blog-content'>
						<div className='meta'>
							<span className='tag'>Tools</span>
							<span className='time'>5 min read</span>
						</div>
						<h3 className='title'>
							Two business tools that have made my job way easier
						</h3>
						<p className='desc'>
							Est est ea perspiciatis facere voluptas qui sit exercitationem
							autem. Et ad placeat quo rerum earum.
						</p>
						<a href='#' className='readmore'>
							Read more
						</a>
					</div>
				</div>
			</div>

			<div className='cta-footer'>
				<button className='viewall'>View all</button>
			</div>
		</section>
	)
}

export default Cta
