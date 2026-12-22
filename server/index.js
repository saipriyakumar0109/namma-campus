import express from 'express'

const app = express()
const PORT = 5000

app.get('/api/health', (req, res) => {
  res.json({ message: 'Namma Campus server is running' })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})