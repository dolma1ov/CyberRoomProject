import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Mail, Lock, User, Phone } from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import { Input } from '../components/common/Input'
import { Button } from '../components/common/Button'
import { toast } from '../store/toastStore'
import { Card } from '../components/common/Card'
import './AuthPage.css'

export const AuthPage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { login, register, isLoading } = useAuthStore()

  const [isLoginMode, setIsLoginMode] = useState(true)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    phone: '',
  })
  const [error, setError] = useState('')

  const from = location.state?.from || '/'

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (isLoginMode) {
      const result = await login({
        email: formData.email,
        password: formData.password,
      })

      if (result.success) {
        toast.success('Добро пожаловать!')
        navigate(from)
      } else {
        toast.error(result.error || 'Ошибка авторизации')
        setError(result.error)
      }
    } else {
      if (formData.password !== formData.password_confirmation) {
        setError('Пароли не совпадают')
        toast.warning(errorMsg)
        return
      }

      const result = await register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        password_confirmation: formData.password_confirmation,
        phone: formData.phone,
      })

      if (result.success) {
        toast.success('Регистрация успешна! Добро пожаловать!')
        navigate(from)
      } else {
        toast.error(result.error || 'Ошибка регистрации')
        setError(result.error)
      }
    }
  }

  const toggleMode = () => {
    setIsLoginMode(!isLoginMode)
    setError('')
    setFormData({
      name: '',
      email: '',
      password: '',
      password_confirmation: '',
      phone: '',
    })
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <Card className="auth-card">
          <div className="auth-header">
            <h1>CyberRoom</h1>
            <h2>{isLoginMode ? 'Вход в систему' : 'Регистрация'}</h2>
            <p>
              {isLoginMode
                ? 'Войдите для бронирования компьютеров'
                : 'Создайте аккаунт для доступа ко всем функциям'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {error && <div className="auth-error">{error}</div>}

            {!isLoginMode && (
              <Input
                label="Имя"
                type="text"
                name="name"
                placeholder="Иван Иванов"
                value={formData.name}
                onChange={handleChange}
                icon={<User size={18} />}
                fullWidth
                required
              />
            )}

            <Input
              label="Email"
              type="email"
              name="email"
              placeholder="example@email.com"
              value={formData.email}
              onChange={handleChange}
              icon={<Mail size={18} />}
              fullWidth
              required
            />

            {!isLoginMode && (
              <Input
                label="Телефон"
                type="tel"
                name="phone"
                placeholder="+7 (999) 123-45-67"
                value={formData.phone}
                onChange={handleChange}
                icon={<Phone size={18} />}
                fullWidth
              />
            )}

            <Input
              label="Пароль"
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              icon={<Lock size={18} />}
              fullWidth
              required
            />

            {!isLoginMode && (
              <Input
                label="Подтверждение пароля"
                type="password"
                name="password_confirmation"
                placeholder="••••••••"
                value={formData.password_confirmation}
                onChange={handleChange}
                icon={<Lock size={18} />}
                fullWidth
                required
              />
            )}

            <Button type="submit" fullWidth size="lg" loading={isLoading}>
              {isLoginMode ? 'Войти' : 'Зарегистрироваться'}
            </Button>

            <div className="auth-divider">
              <span>или</span>
            </div>

            <Button type="button" variant="outline" fullWidth onClick={toggleMode}>
              {isLoginMode ? 'Создать новый аккаунт' : 'Уже есть аккаунт? Войти'}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  )
}