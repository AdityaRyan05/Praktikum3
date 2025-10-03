const express = require('express')
const app = express()
const port = 8001


const TOKEN = "mysecrettoken"


function authBearer(req, res, next) {
  const authHeader = req.headers['authorization']
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1]
    if (token === TOKEN) {
      return next()
    }
  }
  res.status(403).json({ error: "Forbidden - Token salah atau tidak ada" })
}


app.get('/', (req, res) => {
  res.send('Hello, ini API pertamaku!')
})


app.get('/api/about', (req, res) => {
  res.json([
    { id: 1, name: 'Andi', job: 'Senior Programmer' },
    { id: 2, name: 'Budi', job: 'Technical Report' },
    { id: 3, name: 'Cindy', job: 'Front-end Programmer' },
    { id: 4, name: 'Deli', job: 'UI/UX Designer' },
    { id: 5, name: 'Erlang', job: 'Marketing' }
  ])
})


app.get('/api/payments', authBearer, (req, res) => {
  res.json({
    message: "Ini data payments yang dilindungi token.",
    status: "success",
    amount: 750000,
    currency: "IDR"
  })
})

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`)
})
