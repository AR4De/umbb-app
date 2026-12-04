const express = require('express')
const pg = require('pg')
const fs = require('fs')

const app = express()
const db = new pg.Pool({ connectionString: process.env.DATABASE_URL })
const PASSWORD = process.env.ADMIN_PASSWORD || 'admin123'

app.use(express.json())
app.use(express.static('public'))


app.get('/api/departments', async (req, res) => {
  let result = await db.query('SELECT * FROM departments ORDER BY id')
  res.json(result.rows)
})

app.get('/api/announcements', async (req,res) => {
  let result = await db.query('SELECT * FROM announcements ORDER BY id DESC')
  res.json(result.rows);
})

app.post('/api/announcements', async (req, res) => {
  if (req.body.password != PASSWORD) {
    res.status(401).send('wrong password')
    return
  }
  let title = req.body.title
  let content = req.body.content
  await db.query('INSERT INTO announcements (title, content) VALUES ($1, $2)', [title, content])
  res.send('ok')
})

app.put('/api/announcements/:id', async (req, res) => {
  if (req.body.password != PASSWORD) {
    res.status(401).send('wrong password')
    return
  }
  let id = req.params.id
  let title = req.body.title
  let content = req.body.content
  await db.query('UPDATE announcements SET title = $1, content = $2 WHERE id = $3', [title, content, id])
  res.send('ok')
})

app.delete('/api/announcements/:id', async (req, res) => {
  if (req.body.password != PASSWORD) {
    res.status(401).send('wrong password')
    return
  }
  let id = req.params.id
  await db.query('DELETE FROM announcements WHERE id = $1', [id])
  res.send('ok')
})


let sql = fs.readFileSync('init.sql', 'utf8')
db.query(sql)

app.listen(process.env.PORT || 3000)
console.log('server started')
