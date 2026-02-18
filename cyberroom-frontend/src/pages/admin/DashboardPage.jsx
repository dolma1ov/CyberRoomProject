import React, { useState, useEffect } from 'react'
import { statisticsAPI, bookingsAPI } from '../../api/endpoints'
import { Card } from '../../components/common/Card'
import { Loading } from '../../components/common/Loading'
import { StatisticsCharts } from '../../components/admin/StatisticsCharts'
import { BookingsTable } from '../../components/admin/BookingsTable'
import { DashboardCards } from '../../components/admin/DashboardCards'
import './DashboardPage.css'

export const DashboardPage = () => {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [stats, setStats] = useState({
    daily: null,
    weekly: null,
    monthly: null,
    computers: null,
  })
  const [bookings, setBookings] = useState([])
  const [selectedPeriod, setSelectedPeriod] = useState('daily')

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    setError(null)
    try {
      console.log('Fetching admin data...') // Отладка

      const [dailyRes, weeklyRes, monthlyRes, computersRes, bookingsRes] = await Promise.all([
        statisticsAPI.daily(),
        statisticsAPI.weekly(),
        statisticsAPI.monthly(),
        statisticsAPI.computers(),
        bookingsAPI.getAll(),
      ])

      console.log('Daily stats:', dailyRes.data) // Отладка
      console.log('Weekly stats:', weeklyRes.data) // Отладка
      console.log('Monthly stats:', monthlyRes.data) // Отладка
      console.log('Computers stats:', computersRes.data) // Отладка
      console.log('Bookings:', bookingsRes.data) // Отладка

      setStats({
        daily: dailyRes.data.data,
        weekly: weeklyRes.data.data,
        monthly: monthlyRes.data.data,
        computers: computersRes.data.data,
      })

      // Обработка разных форматов ответа
      const bookingsData = bookingsRes.data.data?.data || bookingsRes.data.data || []
      setBookings(Array.isArray(bookingsData) ? bookingsData : [])
      
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
      setError(error.response?.data?.message || 'Ошибка загрузки данных')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <Loading fullScreen text="Загрузка статистики..." />
  }

  if (error) {
    return (
      <div className="dashboard-page">
        <Card className="error-card">
          <h2>Ошибка загрузки</h2>
          <p>{error}</p>
          <button onClick={fetchData} className="retry-button">
            Попробовать снова
          </button>
        </Card>
      </div>
    )
  }

  const currentStats = stats[selectedPeriod]

  return (
    <div className="dashboard-page">
      <div className="dashboard-overview">
        <DashboardCards
          daily={stats.daily}
          weekly={stats.weekly}
          monthly={stats.monthly}
        />
      </div>

      <div className="dashboard-controls">
        <h2>Статистика бронирований</h2>
        <div className="period-selector">
          <button
            className={`period-btn ${selectedPeriod === 'daily' ? 'active' : ''}`}
            onClick={() => setSelectedPeriod('daily')}
          >
            День
          </button>
          <button
            className={`period-btn ${selectedPeriod === 'weekly' ? 'active' : ''}`}
            onClick={() => setSelectedPeriod('weekly')}
          >
            Неделя
          </button>
          <button
            className={`period-btn ${selectedPeriod === 'monthly' ? 'active' : ''}`}
            onClick={() => setSelectedPeriod('monthly')}
          >
            Месяц
          </button>
        </div>
      </div>

      {currentStats ? (
        <StatisticsCharts
          data={currentStats}
          computers={stats.computers}
          period={selectedPeriod}
        />
      ) : (
        <Card className="no-data-card">
          <p>Нет данных для отображения</p>
        </Card>
      )}

      <div className="dashboard-bookings">
        <h2>Последние бронирования ({bookings.length})</h2>
        {bookings.length > 0 ? (
          <BookingsTable bookings={bookings.slice(0, 10)} />
        ) : (
          <Card className="no-data-card">
            <p>Бронирования отсутствуют</p>
          </Card>
        )}
      </div>
    </div>
  )
}