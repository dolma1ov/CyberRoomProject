import laravelAPI from '../../services/laravel-api.js'
import { checkAdmin } from '../../middleware/auth.js'

export async function handleLoadCommand(bot, msg) {
  const auth = checkAdmin(msg)
  
  if (!auth.isAuthorized) {
    return bot.sendMessage(auth.chatId, auth.message)
  }

  const chatId = auth.chatId

  try {
    await bot.sendMessage(chatId, '⚙️ Проверка загрузки...')

    const response = await laravelAPI.getLoad()
    const data = response.data

    const loadEmoji = data.load_percentage >= 90 ? '🔴' : 
                      data.load_percentage >= 70 ? '🟡' : '🟢'

    const message = `
${loadEmoji} *Загрузка компьютеров*

📊 Загруженность: *${data.load_percentage}%*

💻 Всего компьютеров: ${data.total_computers}
✅ Доступно: ${data.available}
🔴 Занято: ${data.occupied}
`

    await bot.sendMessage(chatId, message, { parse_mode: 'Markdown' })

    if (data.load_percentage >= 90) {
      await bot.sendMessage(chatId, '⚠️ *ВНИМАНИЕ!* Высокая загрузка компьютеров!', { parse_mode: 'Markdown' })
    }
  } catch (error) {
    console.error('Load command error:', error)
    await bot.sendMessage(chatId, '❌ Ошибка при получении данных.')
  }
}