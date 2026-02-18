import laravelAPI from '../../services/laravel-api.js'
import { checkAdmin } from '../../middleware/auth.js'

export async function handleMonthCommand(bot, msg) {
  const auth = checkAdmin(msg)
  
  if (!auth.isAuthorized) {
    return bot.sendMessage(auth.chatId, auth.message)
  }

  const chatId = auth.chatId

  try {
    await bot.sendMessage(chatId, '📊 Загрузка статистики за месяц...')

    const response = await laravelAPI.getMonthStats()
    const stats = response.data

    const message = `
📆 *Статистика за месяц* (${stats.month})

📦 Всего бронирований: *${stats.total_bookings}*
💰 Общая выручка: *${parseFloat(stats.total_revenue).toFixed(2)} ₽*
📈 Средняя выручка в день: *${parseFloat(stats.average_daily).toFixed(2)} ₽*
`

    await bot.sendMessage(chatId, message, { parse_mode: 'Markdown' })
  } catch (error) {
    console.error('Month command error:', error)
    await bot.sendMessage(chatId, '❌ Ошибка при получении статистики.')
  }
}