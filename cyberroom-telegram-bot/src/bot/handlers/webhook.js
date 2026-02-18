import config from '../../config/config.js'

export function handleNotification(bot, notification) {
  const { type, data } = notification

  switch (type) {
    case 'booking_created':
      handleBookingCreated(bot, data)
      break
    case 'booking_cancelled':
      handleBookingCancelled(bot, data)
      break
    case 'high_load':
      handleHighLoad(bot, data)
      break
    case 'support_ticket_created':
      handleSupportTicketCreated(bot, data)
      break
    default:
      console.log('Unknown notification type:', type)
  }
}

function handleBookingCreated(bot, data) {
  const message = `
🆕 *Новое бронирование #${data.id}*

👤 Клиент: ${data.user}
💻 Компьютер: ${data.computer}
🕐 Время: ${data.start_time}
💰 Сумма: ${data.total_price} ₽
`

  sendToAdmins(bot, message)
}

function handleBookingCancelled(bot, data) {
  const message = `
❌ *Бронирование отменено #${data.id}*

👤 Клиент: ${data.user}
💻 Компьютер: ${data.computer}
🕐 Было запланировано: ${data.start_time}
`

  sendToAdmins(bot, message)
}

function handleHighLoad(bot, data) {
  const message = `
🔴 *ВЫСОКАЯ ЗАГРУЗКА!*

📊 Загруженность: *${data.load_percentage}%*

🔴 Занято: ${data.occupied_computers}/${data.total_computers}
⚠️ Требуется внимание!
`

  sendToAdmins(bot, message)
}

function handleSupportTicketCreated(bot, data) {
  const priorityEmoji = {
    low: '🟢',
    medium: '🟡',
    high: '🔴',
  }

  const message = `
🎫 *Новый тикет поддержки #${data.id}*

${priorityEmoji[data.priority]} Приоритет: ${data.priority}
👤 От: @${data.telegram_username || 'Unknown'}
📝 Тема: ${data.subject}
💬 Сообщение:
${data.message}

_Используйте /tickets для просмотра всех тикетов_
`

  sendToAdmins(bot, message)
}

function sendToAdmins(bot, message) {
  config.telegram.adminChatIds.forEach(chatId => {
    bot.sendMessage(chatId, message, { parse_mode: 'Markdown' })
      .catch(err => console.error(`Failed to send to admin ${chatId}:`, err.message))
  })
}