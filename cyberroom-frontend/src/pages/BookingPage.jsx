import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Calendar, Clock, DollarSign } from 'lucide-react'
import { computersAPI, bookingsAPI } from '../api/endpoints'
import { useAuthStore } from '../store/authStore'
import { toast } from '../store/toastStore'
import { Card } from '../components/common/Card'
import { Button } from '../components/common/Button'
import { Loading } from '../components/common/Loading'
import { ComputerCard } from '../components/booking/ComputerCard'
import { TimeSlotPicker } from '../components/booking/TimeSlotPicker'
import './BookingPage.css'

export const BookingPage = () => {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuthStore()
  
  const [computers, setComputers] = useState([])
  const [selectedComputer, setSelectedComputer] = useState(null)
  const [selectedDate, setSelectedDate] = useState('')
  const [availableSlots, setAvailableSlots] = useState([])
  const [selectedSlot, setSelectedSlot] = useState(null)
  const [duration, setDuration] = useState(1)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchComputers()
    setSelectedDate(new Date().toISOString().split('T')[0])
  }, [])

  useEffect(() => {
    if (selectedComputer && selectedDate) {
      fetchAvailableSlots()
    }
  }, [selectedComputer, selectedDate])

  const fetchComputers = async () => {
    try {
      const response = await computersAPI.getAll()
      setComputers(response.data.data)
    } catch (error) {
      console.error('Error fetching computers:', error)
      setError('Ошибка загрузки компьютеров')
      toast.error('Не удалось загрузить список компьютеров')
    } finally {
      setLoading(false)
    }
  }

  const fetchAvailableSlots = async () => {
    try {
      const response = await computersAPI.getAvailableSlots(selectedComputer.id, selectedDate)
      setAvailableSlots(response.data.data.available_slots)
      setSelectedSlot(null)
    } catch (error) {
      console.error('Error fetching slots:', error)
      setError('Ошибка загрузки доступных слотов')
      toast.error('Не удалось загрузить доступные слоты')
    }
  }

  const calculateEndTime = () => {
    if (!selectedSlot) return null
    const start = new Date(selectedSlot.timestamp)
    const end = new Date(start.getTime() + duration * 60 * 60 * 1000)
    return end.toISOString()
  }

  const calculatePrice = () => {
    if (!selectedComputer || !duration) return 0
    return (selectedComputer.price_per_hour * duration).toFixed(2)
  }

  const handleSubmit = async () => {
    if (!isAuthenticated) {
      navigate('/auth', { state: { from: '/booking' } })
      return
    }

    if (!selectedComputer || !selectedSlot || !duration) {
      setError('Заполните все поля')
      toast.warning('Пожалуйста, заполните все поля')
      return
    }

    setSubmitting(true)
    setError('')

    try {
      const bookingData = {
        computer_id: selectedComputer.id,
        start_time: selectedSlot.timestamp,
        end_time: calculateEndTime(),
        notes: '',
      }

      await bookingsAPI.create(bookingData)
      
      toast.success('Бронирование успешно создано! Ожидайте подтверждения.', 6000)

      setSelectedComputer(null)
      setDuration(1)
      setSelectedSlot(null)
      setTimeout(() => {
        navigate('/')
      }, 2000)
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Ошибка при создании бронирования'
      setError(errorMsg)
      toast.error(errorMsg) 
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <Loading fullScreen />
  }

  return (
    <div className="booking-page">
      <div className="container">
        <div className="booking-header">
          <h1>Бронирование компьютера</h1>
          <p>Выберите компьютер, дату и время для бронирования</p>
        </div>

        {error && (
          <div className="booking-error">
            {error}
          </div>
        )}

        {/* Шаг 1: Выбор компьютера */}
        <section className="booking-section">
          <div className="section-title-wrapper">
            <h2>Шаг 1: Выберите компьютер</h2>
          </div>

          <div className="computers-grid">
            {computers.map((computer) => (
              <ComputerCard
                key={computer.id}
                computer={computer}
                selected={selectedComputer?.id === computer.id}
                onSelect={() => setSelectedComputer(computer)}
              />
            ))}
          </div>
        </section>

        {/* Шаг 2: Выбор даты */}
        {selectedComputer && (
          <section className="booking-section animate-fade-in">
            <div className="section-title-wrapper">
              <h2>Шаг 2: Выберите дату</h2>
            </div>

            <Card className="date-picker-card">
              <div className="input-group">
                <Calendar size={20} />
                <input
                  type="date"
                  value={selectedDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="date-input"
                />
              </div>
            </Card>
          </section>
        )}

        {/* Шаг 3: Выбор времени */}
        {selectedComputer && selectedDate && (
          <section className="booking-section animate-fade-in">
            <div className="section-title-wrapper">
              <h2>Шаг 3: Выберите время и длительность</h2>
            </div>

            <TimeSlotPicker
              slots={availableSlots}
              selectedSlot={selectedSlot}
              onSelectSlot={setSelectedSlot}
            />

            {selectedSlot && (
              <Card className="duration-card">
                <h3>Длительность бронирования</h3>
                <div className="duration-selector">
                  {[1, 2, 3, 4, 5, 6].map((hours) => (
                    <button
                      key={hours}
                      className={`duration-btn ${duration === hours ? 'active' : ''}`}
                      onClick={() => setDuration(hours)}
                    >
                      {hours} {hours === 1 ? 'час' : hours < 5 ? 'часа' : 'часов'}
                    </button>
                  ))}
                </div>
              </Card>
            )}
          </section>
        )}

        {/* Шаг 4: Подтверждение */}
        {selectedComputer && selectedSlot && duration && (
          <section className="booking-section animate-fade-in">
            <Card className="summary-card">
              <h2>Итого</h2>
              
              <div className="summary-details">
                <div className="summary-row">
                  <span>Компьютер:</span>
                  <strong>{selectedComputer.name}</strong>
                </div>
                <div className="summary-row">
                  <span>Дата:</span>
                  <strong>{new Date(selectedDate).toLocaleDateString('ru-RU')}</strong>
                </div>
                <div className="summary-row">
                  <span>Время начала:</span>
                  <strong>{selectedSlot.start}</strong>
                </div>
                <div className="summary-row">
                  <span>Длительность:</span>
                  <strong>{duration} {duration === 1 ? 'час' : duration < 5 ? 'часа' : 'часов'}</strong>
                </div>
                <div className="summary-row summary-price">
                  <span>Итоговая стоимость:</span>
                  <strong className="price">{calculatePrice()} ₽</strong>
                </div>
              </div>

              <Button
                size="lg"
                fullWidth
                onClick={handleSubmit}
                loading={submitting}
                icon={<DollarSign size={20} />}
              >
                Подтвердить бронирование
              </Button>

              {!isAuthenticated && (
                <p className="auth-notice">
                  Для бронирования необходимо войти в систему
                </p>
              )}
            </Card>
          </section>
        )}
      </div>
    </div>
  )
}