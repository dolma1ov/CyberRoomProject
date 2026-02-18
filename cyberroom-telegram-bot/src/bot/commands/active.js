import laravelAPI from '../../services/laravel-api.js'
import { checkAdmin } from '../../middleware/auth.js'

export async function handleActiveCommand(bot, msg) {
  const auth = checkAdmin(msg)
  
  if (!auth.isAuthorized) {
    return bot.sendMessage(auth.chatId, auth.message)
  }

  const chatId = auth.chatId

  try {
    await bot.sendMessage(chatId, '👥 Загрузка активных пользователей...')

    const response = await laravelAPI.getActiveUsers()
    const data = response.data

    if (data.count === 0) {
      return bot.sendMessage(chatId, '✅ Активных пользователей нет.')
    }

    let message = `👥 *Активные пользователи* (${data.count})\n\n`

    data.users.forEach((user, index) => {
      message += `${index + 1}. *${user.name}*\n`
      message += `   💻 ${user.computer}\n`
      message += `   ⏰ ${user.start_time} — ${user.end_time}\n\n`
    })

    await bot.sendMessage(chatId, message, { parse_mode: 'Markdown' })
  } catch (error) {
    console.error('Active command error:', error)
    await bot.sendMessage(chatId, '❌ Ошибка при получении данных.')
  }
}