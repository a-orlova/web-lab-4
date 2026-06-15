import express from 'express'
import https from 'https'

const app = express()
const PORT = process.env.PORT || 3000
const MOODLE_LOGIN = 'alenaorlova'

function fetchUserLogin(id) {
  return new Promise((resolve, reject) => {
    https
      .get(`https://nd.kodaktor.ru/users/${id}`, (response) => {
        let data = ''

        response.on('data', (chunk) => {
          data += chunk
        })

        response.on('end', () => {
          try {
            const json = JSON.parse(data)
            resolve(json.login ?? '')
          } catch {
            resolve('')
          }
        })
      })
      .on('error', reject)
  })
}

app.get('/login', (req, res) => {
  res.type('text/plain').send(MOODLE_LOGIN)
})

app.get('/id/:n', async (req, res) => {
  try {
    const login = await fetchUserLogin(req.params.n)
    res.type('text/plain').send(login)
  } catch {
    res.status(500).type('text/plain').send('')
  }
})

app.listen(PORT, () => {
  console.log(`Server: http://localhost:${PORT}`)
})
