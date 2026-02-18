import config from '../config/config.js'

export function isAdmin(chatId) {
  return config.telegram.adminChatIds.includes(chatId)
}

export function checkAdmin(msg) {
  const chatId = msg.chat.id
  if (!isAdmin(chatId)) {
    return {
      isAuthorized: false,
      chatId,
      message: '❌ У вас нет доступа к этой команде.\n\nТолько администраторы могут использовать команды управления.',
    }
  }
  return { isAuthorized: true, chatId }
}