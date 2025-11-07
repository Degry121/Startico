const express = require('express')
const cors = require('cors')
const { Pool } = require('pg')

const app = express()
const port = 5000

const allowedOrigins = ['http://localhost:5173', 'http://localhost:5177']

app.use(
	cors({
		origin: function (origin, callback) {
			if (!origin || allowedOrigins.includes(origin)) {
				callback(null, true)
			} else {
				callback(new Error('Not allowed by CORS'))
			}
		},
	})
)
app.use(express.json())

const pool = new Pool({
	user: 'postgres',
	host: 'localhost',
	database: 'postgres',
	password: '1234',
	port: 5432,
})

pool.connect((err, client, release) => {
	if (err) {
		console.error('Ошибка подключения к БД:', err)
	} else {
		console.log('Подключено к PostgreSQL')
		release()
	}
})

app.get('/', (req, res) => {
	res.send('Backend API работает!')
})

app.get('/api/reviews', async (req, res) => {
	try {
		const result = await pool.query('SELECT * FROM reviews ORDER BY id ASC')
		res.json(result.rows)
	} catch (err) {
		console.error('Ошибка в /api/reviews:', err)
		res.status(500).json({ error: 'Server error' })
	}
})

app.get('/api/price', async (req, res) => {
	try {
		const result = await pool.query('SELECT * FROM price ORDER BY id')
		res.json(result.rows)
	} catch (err) {
		console.error('Ошибка в /api/price:', err)
		res.status(500).json({ error: 'Server error' })
	}
})

app.post('/api/subscribe', async (req, res) => {
	const { email } = req.body
	if (!email) return res.status(400).json({ error: 'No email!' })
	try {
		await pool.query('INSERT INTO subscribers (email) VALUES ($1)', [email])
		res.status(200).json({ message: 'Subscribed' })
	} catch (err) {
		res.status(500).json({ error: 'Server error' })
	}
})

app.use((req, res) => {
	res.status(404).json({ error: 'Route not found' })
})

app.listen(port, () => {
	console.log(`Сервер запущен на http://localhost:${port}`)
})
