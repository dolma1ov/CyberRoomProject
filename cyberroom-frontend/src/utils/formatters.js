export const formatPrice = (price) => {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0,
  }).format(price)
}

export const formatDate = (date, includeTime = false) => {
  const options = {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }

  if (includeTime) {
    options.hour = '2-digit'
    options.minute = '2-digit'
  }

  return new Date(date).toLocaleString('ru-RU', options)
}

export const formatDuration = (hours) => {
  if (hours === 1) return '1 час'
  if (hours < 5) return `${hours} часа`
  return `${hours} часов`
}

export const getDayName = (date) => {
  return new Date(date).toLocaleDateString('ru-RU', { weekday: 'long' })
}

export const getMonthName = (date) => {
  return new Date(date).toLocaleDateString('ru-RU', { month: 'long' })
}