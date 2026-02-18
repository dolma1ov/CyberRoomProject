import dotenv from 'dotenv'
dotenv.config()

export default {
  telegram: {
    botToken: process.env.TELEGRAM_BOT_TOKEN,
    adminChatIds: process.env.TELEGRAM_ADMIN_CHAT_IDS?.split(',').map(id => parseInt(id.trim())) || [],
  },

  laravel: {
    apiUrl: process.env.LARAVEL_API_URL || 'http://localhost:8000/api/v1',
    apiToken: process.env.LARAVEL_API_TOKEN,
  },

  server: {
    port: process.env.PORT || 3001,
  },
}