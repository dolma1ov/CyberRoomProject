import laravelAPI from '../../services/laravel-api.js'
import { checkAdmin } from '../../middleware/auth.js'

export async function handleStatsCommand(bot, msg) {
  const auth = checkAdmin(msg)
  
  if (!auth.isAuthorized) {
    return bot.sendMessage(auth.chatId, auth.message)
  }

  const chatId = auth.chatId

  try {
    await bot.sendMessage(chatId, '📊 Загрузка статистики за сегодня...')

    const response = await laravelAPI.getTodayStats()
    const stats = response.data

    const message = `
📊 *Статистика за сегодня* (${stats.date})

📦 Всего бронирований: *${stats.total_bookings}*
💰 Общая выручка: *${parseFloat(stats.total_revenue).toFixed(2)} ₽*
💵 Средний чек: *${parseFloat(stats.average_booking || 0).toFixed(2)} ₽*

✅ Завершенных: ${stats.completed}
⏳ Активных: ${stats.active}
`

    await bot.sendMessage(chatId, message, { parse_mode: 'Markdown' })
  } catch (error) {
    console.error('Stats command error:', error)
    await bot.sendMessage(chatId, '❌ Ошибка при получении статистики. Проверьте подключение к API.')
  }
}