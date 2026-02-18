import axios from 'axios'
import config from '../config/config.js'

class LaravelAPI {
  constructor() {
    this.client = axios.create({
      baseURL: config.laravel.apiUrl,
      headers: {
        'Authorization': `Bearer ${config.laravel.apiToken}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      timeout: 10000,
    })
  }

  async getTodayStats() {
    try {
      const response = await this.client.get('/telegram/statistics/today')
      return response.data
    } catch (error) {
      console.error('Error fetching today stats:', error.message)
      throw error
    }
  }

  async getWeekStats() {
    try {
      const response = await this.client.get('/telegram/statistics/week')
      return response.data
    } catch (error) {
      console.error('Error fetching week stats:', error.message)
      throw error
    }
  }

  async getMonthStats() {
    try {
      const response = await this.client.get('/telegram/statistics/month')
      return response.data
    } catch (error) {
      console.error('Error fetching month stats:', error.message)
      throw error
    }
  }

  async getActiveUsers() {
    try {
      const response = await this.client.get('/telegram/statistics/active-users')
      return response.data
    } catch (error) {
      console.error('Error fetching active users:', error.message)
      throw error
    }
  }

  async getLoad() {
    try {
      const response = await this.client.get('/telegram/statistics/load')
      return response.data
    } catch (error) {
      console.error('Error fetching load:', error.message)
      throw error
    }
  }

  async createSupportTicket(chatId, username, subject, message) {
    try {
      const response = await this.client.post('/telegram/support-tickets', {
        telegram_chat_id: chatId.toString(),
        telegram_username: username,
        subject,
        message,
        priority: 'medium',
      })
      return response.data
    } catch (error) {
      console.error('Error creating support ticket:', error.message)
      throw error
    }
  }

  async getSupportTickets(status = null) {
    try {
      const params = status ? { status } : {}
      const response = await this.client.get('/telegram/support-tickets', { params })
      return response.data
    } catch (error) {
      console.error('Error fetching support tickets:', error.message)
      throw error
    }
  }

  async updateSupportTicket(ticketId, updates) {
    try {
      const response = await this.client.put(`/telegram/support-tickets/${ticketId}`, updates)
      return response.data
    } catch (error) {
      console.error('Error updating support ticket:', error.message)
      throw error
    }
  }
}

export default new LaravelAPI()