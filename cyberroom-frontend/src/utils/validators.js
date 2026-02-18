export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

export const validatePhone = (phone) => {
  const re = /^\+?[0-9\s\-\(\)]{10,}$/
  return re.test(phone)
}

export const validatePassword = (password) => {
  return password.length >= 8
}

export const validateBookingTime = (startTime, endTime) => {
  const start = new Date(startTime)
  const end = new Date(endTime)
  const now = new Date()

  if (start < now) {
    return { valid: false, error: 'Время начала должно быть в будущем' }
  }

  if (end <= start) {
    return { valid: false, error: 'Время окончания должно быть после начала' }
  }

  const duration = (end - start) / (1000 * 60 * 60)
  if (duration < 1) {
    return { valid: false, error: 'Минимальная длительность - 1 час' }
  }

  if (duration > 12) {
    return { valid: false, error: 'Максимальная длительность - 12 часов' }
  }

  return { valid: true }
}