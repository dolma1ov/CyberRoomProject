import React from 'react'
import { TrendingUp, Calendar, DollarSign } from 'lucide-react'
import { Card } from '../common/Card'
import './DashboardCards.css'

export const DashboardCards = ({ daily, weekly, monthly }) => {
  const cards = [
    {
      title: 'Сегодня',
      icon: <Calendar size={28} />,
      bookings: daily?.total_bookings || 0,
      revenue: daily?.total_revenue || 0,
      color: '#3b82f6',
    },
    {
      title: 'Эта неделя',
      icon: <TrendingUp size={28} />,
      bookings: weekly?.total_bookings || 0,
      revenue: weekly?.total_revenue || 0,
      color: '#22c55e',
    },
    {
      title: 'Этот месяц',
      icon: <DollarSign size={28} />,
      bookings: monthly?.total_bookings || 0,
      revenue: monthly?.total_revenue || 0,
      color: '#f59e0b',
    },
  ]

  return (
    <div className="dashboard-cards">
      {cards.map((card, index) => (
        <Card key={index} className="stat-card">
          <div className="stat-header">
            <div
              className="stat-icon"
              style={{ backgroundColor: `${card.color}15`, color: card.color }}
            >
              {card.icon}
            </div>
            <h3 className="stat-title">{card.title}</h3>
          </div>

          <div className="stat-content">
            <div className="stat-row">
              <span className="stat-label">Бронирований:</span>
              <span className="stat-value">{card.bookings}</span>
            </div>
            <div className="stat-row">
              <span className="stat-label">Выручка:</span>
              <span className="stat-value revenue">
                {new Intl.NumberFormat('ru-RU').format(card.revenue)} ₽
              </span>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}