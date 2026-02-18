import React, { useState, useEffect } from 'react'
import { TrendingUp, Users, DollarSign, Calendar } from 'lucide-react'
import { statisticsAPI, bookingsAPI } from '../../api/endpoints'
import { Card } from '../../components/common/Card'
import { Loading } from '../../components/common/Loading'
import { StatisticsCharts } from '../../components/admin/StatisticsCharts'
import { Button } from '../common/Button'
import { BookingsTable } from '../../components/admin/BookingsTable'
import { DashboardCards } from '../../components/admin/DashboardCards'
import './DashboardPage.css'

export const DashboardPage = () => {
  const [loading, setLoading] = useState(true)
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
    try {
      const [dailyRes, weeklyRes, monthlyRes, computersRes, bookingsRes] = await Promise.all([
        statisticsAPI.daily(),
        statisticsAPI.weekly(),
        statisticsAPI.monthly(),
        statisticsAPI.computers(),
        bookingsAPI.getAll(),
      ])

      setStats({
        daily: dailyRes.data.data,
        weekly: weeklyRes.data.data,
        monthly: monthlyRes.data.data,
        computers: computersRes.data.data,
      })

      setBookings(bookingsRes.data.data.data || bookingsRes.data.data)
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <Loading fullScreen text="Загрузка статистики..." />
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
          > <Button/>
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

      <StatisticsCharts
        data={currentStats}
        computers={stats.computers}
        period={selectedPeriod}
      />

      <div className="dashboard-bookings">
        <h2>Последние бронирования</h2>
        <BookingsTable bookings={bookings.slice(0, 10)} />
      </div>
    </div>
  )
}