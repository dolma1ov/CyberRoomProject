import React from 'react'
import { Outlet, Link, useNavigate } from 'react-router-dom'
import { Home, LogOut, BarChart3 } from 'lucide-react'
import { useAuthStore } from '../../store/authStore'
import { Button } from '../common/Button'
import { ThemeToggle } from '../common/ThemeToggle'
import './AdminLayout.css'

export const AdminLayout = () => {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/auth')
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-logo">
          <h2>CyberRoom Admin</h2>
        </div>

        <nav className="admin-nav">
          <Link to="/admin" className="admin-nav-link">
            <BarChart3 size={20} />
            Статистика
          </Link>
          <Link to="/" className="admin-nav-link">
            <Home size={20} />
            На главную
          </Link>
        </nav>

        <div className="admin-user">
          <div className="admin-user-info">
            <p className="admin-user-name">{user?.name}</p>
            <p className="admin-user-role">Администратор</p>
            <p className="admin-user-email">{user?.email}</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            icon={<LogOut size={18} />}
          >
            Выйти
          </Button>
        </div>
      </aside>

      <div className="admin-main">
        <div className="admin-header">
          <h1>Панель управления</h1>
          <ThemeToggle />
        </div>

        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  )
}