import express from 'express'
import bodyParser from 'body-parser'
import config from './config/config.js'
import { initBot } from './bot/bot.js'
import { handleNotification } from './bot/handlers/webhook.js'

const app = express()
const bot = initBot()

app.use(bodyParser.json())

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.post('/notify', (req, res) => {
  try {
    const notification = req.body
    console.log('📩 Received notification:', notification.type)

    handleNotification(bot, notification)

    res.json({ success: true, message: 'Notification received' })
  } catch (error) {
    console.error('Notification handling error:', error)
    res.status(500).json({ success: false, error: error.message })
  }
})

const PORT = config.server.port
app.listen(PORT, () => {
  console.log(`🚀 Express server running on port ${PORT}`)
  console.log(`📡 Webhook endpoint: http://localhost:${PORT}/notify`)
})