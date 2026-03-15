const express = require('express')
const cors = require('cors')
const { port, corsAllowedOrigins } = require('./config/env')
const { initializeDatabase } = require('./db/init')
const healthRoutes = require('./routes/healthRoutes')
const applicationRoutes = require('./routes/applicationRoutes')
const adminRoutes = require('./routes/adminRoutes')

const app = express()

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || !corsAllowedOrigins.length || corsAllowedOrigins.includes(origin)) {
        callback(null, true)
        return
      }

      callback(new Error('Not allowed by CORS'))
    },
  }),
)
app.use(express.json())

app.use('/api', healthRoutes)
app.use('/api', applicationRoutes)
app.use('/api', adminRoutes)

app.use((error, request, response, next) => {
  if (response.headersSent) {
    next(error)
    return
  }

  console.error(error)
  response.status(500).json({ message: 'Internal server error.' })
})

initializeDatabase()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server is running on http://localhost:${port}`)
    })
  })
  .catch((error) => {
    console.error('Failed to initialize database.', error)
    process.exit(1)
  })
