import React from 'react'
import { Card } from '../common/Card'
import './BookingsTable.css'

export const BookingsTable = ({ bookings }) => {
  const getStatusColor = (status) => {
    const colors = {
      pending: 'status-pending',
      confirmed: 'status-confirmed',
      completed: 'status-completed',
      cancelled: 'status-cancelled',
    }
    return colors[status] || ''
  }

  const getStatusLabel = (status) => {
    const labels = {
      pending: 'Ожидает',
      confirmed: 'Подтверждено',
      completed: 'Завершено',
      cancelled: 'Отменено',
    }
    return labels[status] || status
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <Card className="bookings-table-card">
      <div className="table-wrapper">
        <table className="bookings-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Клиент</th>
              <th>Компьютер</th>
              <th>Дата и время</th>
              <th>Сумма</th>
              <th>Статус</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id}>
                <td>#{booking.id}</td>
                <td>
                  <div className="client-info">
                    <div className="client-name">{booking.user?.name}</div>
                    <div className="client-email">{booking.user?.email}</div>
                  </div>
                </td>
                <td>{booking.computer?.name}</td>
                <td>{formatDate(booking.start_time)}</td>
                <td className="price-cell">
                  {new Intl.NumberFormat('ru-RU').format(booking.total_price)} ₽
                </td>
                <td>
                  <span className={`status-badge ${getStatusColor(booking.status)}`}>
                    {getStatusLabel(booking.status)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {bookings.length === 0 && (
          <div className="table-empty">
            <p>Бронирования отсутствуют</p>
          </div>
        )}
      </div>
    </Card>
  )
}