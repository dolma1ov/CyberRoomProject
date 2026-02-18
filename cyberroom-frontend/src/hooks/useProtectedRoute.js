import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

export const useProtectedRoute = (requireAdmin = false) => {
  const navigate = useNavigate()
  const { isAuthenticated, user, checkAuth } = useAuthStore()

  useEffect(() => {
    const verify = async () => {
      await checkAuth()

      if (!isAuthenticated) {
        navigate('/auth', { replace: true })
        return
      }

      if (requireAdmin && user?.role !== 'admin') {
        navigate('/', { replace: true })
      }
    }

    verify()
  }, [isAuthenticated, user, requireAdmin, navigate, checkAuth])

  return { isAuthenticated, user }
}