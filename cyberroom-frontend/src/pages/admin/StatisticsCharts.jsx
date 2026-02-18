import React from 'react'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { Card } from '../common/Card'
import './StatisticsCharts.css'

export const StatisticsCharts = ({ data, computers, period }) => {
  if (!data) return null

  const COLORS = ['#3b82f6', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6']

  const chartData =
    period === 'daily'
      ? data.hourly_data
      : period === 'weekly'
      ? data.daily_data
      : data.daily_data

  const xDataKey = period === 'daily' ? 'hour' : 'date'

  return (
    <div className="statistics-charts">
      {/* Bookings Chart */}
      <Card className="chart-card">
        <h3 className="chart-title">Количество бронирований</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
            <XAxis
              dataKey={xDataKey}
              stroke="var(--text-secondary)"
              style={{ fontSize: '0.875rem' }}
            />
            <YAxis stroke="var(--text-secondary)" style={{ fontSize: '0.875rem' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
              }}
            />
            <Legend />
            <Bar dataKey="bookings" fill="#3b82f6" name="Бронирований" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Revenue Chart */}
      <Card className="chart-card">
        <h3 className="chart-title">Выручка</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
            <XAxis
              dataKey={xDataKey}
              stroke="var(--text-secondary)"
              style={{ fontSize: '0.875rem' }}
            />
            <YAxis stroke="var(--text-secondary)" style={{ fontSize: '0.875rem' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#22c55e"
              strokeWidth={3}
              name="Выручка (₽)"
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {computers && (
        <Card className="chart-card">
          <h3 className="chart-title">Распределение по компьютерам</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={computers}
                dataKey="bookings"
                nameKey="computer_name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label={(entry) => `${entry.computer_name}: ${entry.bookings}`}
              >
                {computers.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      )}
    </div>
  )
}