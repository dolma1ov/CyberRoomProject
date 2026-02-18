import React, { useState } from 'react'
import { User, Mail, Phone, Lock, Save, X } from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import { Card } from '../components/common/Card'
import { Input } from '../components/common/Input'
import { Button } from '../components/common/Button'
import { toast } from '../store/toastStore'
import api from '../api/axios'
import './ProfilePage.css'

export const ProfilePage = () => {
  const { user, checkAuth } = useAuthStore()
  const [isEditing, setIsEditing] = useState(false)
  const [isChangingPassword, setIsChangingPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })

  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  })

  const [passwordData, setPasswordData] = useState({
    current_password: '',
    password: '',
    password_confirmation: '',
  })

  const handleProfileChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value,
    })
  }

  const handlePasswordChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    })
  }

const handleUpdateProfile = async (e) => {
  e.preventDefault()
  setLoading(true)
  setMessage({ type: '', text: '' })

  try {
    const response = await api.put('/profile', profileData)

    if (response.data.success) {
      toast.success('Профиль успешно обновлен') // ДОБАВЛЕНО
      setMessage({ type: 'success', text: 'Профиль успешно обновлен' })

      const updatedUser = response.data.data
      useAuthStore.getState().updateUser(updatedUser)

      setIsEditing(false)
    }
  } catch (error) {
    const errorMsg = error.response?.data?.message || 'Ошибка при обновлении профиля'
    toast.error(errorMsg) // ДОБАВЛЕНО
    setMessage({
      type: 'error',
      text: errorMsg,
    })
  } finally {
    setLoading(false)
  }
}

  const handleUpdatePassword = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage({ type: '', text: '' })

    if (passwordData.password !== passwordData.password_confirmation) {
      toast.warning('Пароли не совпадают')
      setMessage({ type: 'error', text: 'Пароли не совпадают' })
      setLoading(false)
      return
    }

    try {
      const response = await api.put('/profile/password', passwordData)

      if (response.data.success) {
        toast.success('Пароль успешно изменен')
        setMessage({ type: 'success', text: 'Пароль успешно изменен' })
        setPasswordData({
          current_password: '',
          password: '',
          password_confirmation: '',
        })
        setIsChangingPassword(false)
      }
    } catch (error) {
        const errorMsg = error.response?.data?.message || 'Ошибка при изменении пароля'
        toast.error(errorMsg)
        setMessage({
          type: 'error',
          text: errorMsg,
        })
      } finally {
        setLoading(false)
      }
    }

  const cancelEdit = () => {
    setProfileData({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
    })
    setIsEditing(false)
    setMessage({ type: '', text: '' })
  }

  return (
    <div className="profile-page">
      <div className="container container-narrow">
        <div className="profile-header">
          <h1>Личный кабинет</h1>
          <p>Управление вашими данными и настройками</p>
        </div>

        {message.text && (
          <div className={`profile-message ${message.type}`}>
            {message.text}
          </div>
        )}

        {/* Информация о профиле */}
        <Card className="profile-card">
          <div className="profile-card-header">
            <h2>Личные данные</h2>
            {!isEditing && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditing(true)}
                icon={<User size={18} />}
              >
                Редактировать
              </Button>
            )}
          </div>

          <form onSubmit={handleUpdateProfile} className="profile-form">
            <div className="profile-avatar">
              <div className="avatar-circle">
                <User size={48} />
              </div>
              <div className="avatar-info">
                <h3>{user?.name}</h3>
                <p className="user-role-badge">
                  {user?.role === 'admin' ? 'Администратор' : 'Пользователь'}
                </p>
              </div>
            </div>

            <Input
              label="Имя"
              name="name"
              value={profileData.name}
              onChange={handleProfileChange}
              icon={<User size={18} />}
              fullWidth
              disabled={!isEditing}
              required
            />

            <Input
              label="Email"
              name="email"
              type="email"
              value={profileData.email}
              onChange={handleProfileChange}
              icon={<Mail size={18} />}
              fullWidth
              disabled={!isEditing}
              required
            />

            <Input
              label="Телефон"
              name="phone"
              type="tel"
              value={profileData.phone}
              onChange={handleProfileChange}
              icon={<Phone size={18} />}
              fullWidth
              disabled={!isEditing}
            />

            {isEditing && (
              <div className="form-actions">
                <Button
                  type="button"
                  variant="outline"
                  onClick={cancelEdit}
                  icon={<X size={18} />}
                >
                  Отмена
                </Button>
                <Button
                  type="submit"
                  loading={loading}
                  icon={<Save size={18} />}
                >
                  Сохранить изменения
                </Button>
              </div>
            )}
          </form>
        </Card>

        {/* Изменение пароля */}
        <Card className="profile-card">
          <div className="profile-card-header">
            <h2>Безопасность</h2>
            {!isChangingPassword && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsChangingPassword(true)}
                icon={<Lock size={18} />}
              >
                Изменить пароль
              </Button>
            )}
          </div>

          {isChangingPassword ? (
            <form onSubmit={handleUpdatePassword} className="profile-form">
              <Input
                label="Текущий пароль"
                name="current_password"
                type="password"
                value={passwordData.current_password}
                onChange={handlePasswordChange}
                icon={<Lock size={18} />}
                fullWidth
                required
              />

              <Input
                label="Новый пароль"
                name="password"
                type="password"
                value={passwordData.password}
                onChange={handlePasswordChange}
                icon={<Lock size={18} />}
                fullWidth
                required
              />

              <Input
                label="Подтверждение нового пароля"
                name="password_confirmation"
                type="password"
                value={passwordData.password_confirmation}
                onChange={handlePasswordChange}
                icon={<Lock size={18} />}
                fullWidth
                required
              />

              <div className="form-actions">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsChangingPassword(false)
                    setPasswordData({
                      current_password: '',
                      password: '',
                      password_confirmation: '',
                    })
                    setMessage({ type: '', text: '' })
                  }}
                  icon={<X size={18} />}
                >
                  Отмена
                </Button>
                <Button
                  type="submit"
                  loading={loading}
                  icon={<Save size={18} />}
                >
                  Изменить пароль
                </Button>
              </div>
            </form>
          ) : (
            <p className="password-hint">
              Рекомендуем использовать надежный пароль длиной не менее 8 символов
            </p>
          )}
        </Card>

    
        <Card className="profile-card">
          <h2>Моя статистика</h2>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-value">0</div>
              <div className="stat-label">Всего бронирований</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">0</div>
              <div className="stat-label">Активных</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">0 ₽</div>
              <div className="stat-label">Потрачено</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}