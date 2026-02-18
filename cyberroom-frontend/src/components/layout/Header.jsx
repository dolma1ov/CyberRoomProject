import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LogOut, User, LayoutDashboard, UserCircle } from 'lucide-react'
import { useAuthStore } from '../../store/authStore'
import { ThemeToggle } from '../common/ThemeToggle'
import { Button } from '../common/Button'
import './Header.css'

export const Header = () => {
  const { user, isAuthenticated, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/auth')
  }

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <h1>CyberRoom</h1>
          </Link>

          <nav className="nav">
            <Link to="/" className="nav-link">Главная</Link>
            <Link to="/booking" className="nav-link">Бронирование</Link>
            <Link to="/about" className="nav-link">О нас</Link>
            {user?.role === 'admin' && (
              <Link to="/admin" className="nav-link nav-link-admin">
                <LayoutDashboard size={18} />
                Админ-панель
              </Link>
            )}
          </nav>

          <div className="header-actions">
            <ThemeToggle />

            {isAuthenticated ? (
              <div className="user-menu">
                <Link to="/profile" className="user-profile-link">
                  <UserCircle size={20} />
                  <span className="user-name">{user?.name}</span>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  icon={<LogOut size={18} />}
                >
                  Выйти
                </Button>
              </div>
            ) : (
              <Link to="/auth">
                <Button size="sm" icon={<User size={18} />}>
                  Войти
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}