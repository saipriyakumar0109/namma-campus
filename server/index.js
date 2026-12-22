import express from 'express'

const app = express()
const PORT = 5000

app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ message: 'Namma Campus server is running' })
})

app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body || {}

  if (typeof name !== 'string' || !name.trim() || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ message: 'Enter a valid name and email.' })
  }

  if (typeof password !== 'string' || password.length < 8) {
    return res.status(400).json({ message: 'Password must be at least 8 characters.' })
  }

  res.json({ message: `Server received your details, ${name.trim()}. Nothing is saved yet.` })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})