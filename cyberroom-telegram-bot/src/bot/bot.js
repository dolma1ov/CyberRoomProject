import TelegramBot from 'node-telegram-bot-api'
import config from '../config/config.js'
import { handleStatsCommand } from './commands/stats.js'
import { handleWeekCommand } from './commands/week.js'
import { handleMonthCommand } from './commands/month.js'
import { handleActiveCommand } from './commands/active.js'
import { handleLoadCommand } from './commands/load.js'
import { initSupportHandler } from './handlers/support.js'

const bot = new TelegramBot(config.telegram.botToken, { polling: true })

export function initBot() {
  console.log('🤖 Telegram Bot started')

  bot.onText(/\/stats/, (msg) => handleStatsCommand(bot, msg))
  bot.onText(/\/week/, (msg) => handleWeekCommand(bot, msg))
  bot.onText(/\/month/, (msg) => handleMonthCommand(bot, msg))
  bot.onText(/\/active/, (msg) => handleActiveCommand(bot, msg))
  bot.onText(/\/load/, (msg) => handleLoadCommand(bot, msg))

  bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id
    const message = `
👋 Добро пожаловать в *CyberRoom Bot*!

📋 Доступные команды:

*Для администраторов:*
/stats - Статистика за сегодня
/week - Статистика за неделю
/month - Статистика за месяц
/active - Активные пользователи
/load - Загрузка компьютеров

*Для всех:*
/support - Создать тикет поддержки
/help - Показать эту справку
`
    bot.sendMessage(chatId, message, { parse_mode: 'Markdown' })
  })

  bot.onText(/\/help/, (msg) => {
    const chatId = msg.chat.id
    bot.sendMessage(chatId, 'Используйте /start для просмотра списка команд')
  })

  initSupportHandler(bot)

  bot.on('polling_error', (error) => {
    console.error('Polling error:', error.message)
  })

  return bot
}

export default bot