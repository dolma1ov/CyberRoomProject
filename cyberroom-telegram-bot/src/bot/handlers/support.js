import laravelAPI from '../../services/laravel-api.js'

const userStates = new Map()

export function initSupportHandler(bot) {
  bot.onText(/\/support/, async (msg) => {
    const chatId = msg.chat.id
    const username = msg.from.username

    userStates.set(chatId, { stage: 'awaiting_subject' })

    await bot.sendMessage(chatId, 
      '🎫 *Создание тикета поддержки*\n\n' +
      'Пожалуйста, опишите вашу проблему или вопрос:\n\n' +
      '_(Отправьте сообщение с описанием)_',
      { parse_mode: 'Markdown' }
    )
  })

  bot.on('message', async (msg) => {
    if (msg.text && msg.text.startsWith('/')) return

    const chatId = msg.chat.id
    const state = userStates.get(chatId)

    if (!state) return

    if (state.stage === 'awaiting_subject') {
      try {
        await bot.sendMessage(chatId, '⏳ Создание тикета...')

        const response = await laravelAPI.createSupportTicket(
          chatId,
          msg.from.username,
          'Запрос поддержки',
          msg.text
        )

        userStates.delete(chatId)

        await bot.sendMessage(chatId, 
          `✅ Тикет создан!\n\n` +
          `🎫 Номер тикета: #${response.data.id}\n` +
          `📝 Ваше сообщение передано администрации.\n` +
          `⏰ Мы ответим в ближайшее время.`,
          { parse_mode: 'Markdown' }
        )
      } catch (error) {
        console.error('Support ticket creation error:', error)
        userStates.delete(chatId)
        await bot.sendMessage(chatId, '❌ Ошибка при создании тикета. Попробуйте позже.')
      }
    }
  })
}