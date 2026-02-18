import laravelAPI from '../../services/laravel-api.js'
import { checkAdmin } from '../../middleware/auth.js'

export async function handleWeekCommand(bot, msg) {
  const auth = checkAdmin(msg)
  
  if (!auth.isAuthorized) {
    return bot.sendMessage(auth.chatId, auth.message)
  }

  const chatId = auth.chatId

  try {
    await bot.sendMessage(chatId, '📊 Загрузка статистики за неделю...')

    const response = await laravelAPI.getWeekStats()
    const stats = response.data

    const message = `
📅 *Статистика за неделю*
${stats.start_date} — ${stats.end_date}

📦 Всего бронирований: *${stats.total_bookings}*
💰 Общая выручка: *${parseFloat(stats.total_revenue).toFixed(2)} ₽*
📈 Средняя выручка в день: *${parseFloat(stats.average_daily).toFixed(2)} ₽*
`

    await bot.sendMessage(chatId, message, { parse_mode: 'Markdown' })
  } catch (error) {
    console.error('Week command error:', error)
    await bot.sendMessage(chatId, '❌ Ошибка при получении статистики.')
  }
}