import { create } from 'zustand'
import { authAPI } from '../api/endpoints'

// localstorage help func
const saveToStorage = (user, token) => {
  try {
    localStorage.setItem('user', JSON.stringify(user))
    localStorage.setItem('token', token)
    localStorage.setItem('isAuthenticated', 'true')
  } catch (error) {
    console.error('Error saving to storage:', error)
  }
}

const loadFromStorage = () => {
  try {
    const userStr = localStorage.getItem('user')
    const token = localStorage.getItem('token')
    const isAuthStr = localStorage.getItem('isAuthenticated')

    if (!token || isAuthStr !== 'true') {
      return { user: null, token: null, isAuthenticated: false }
    }

    const user = userStr ? JSON.parse(userStr) : null
    return { user, token, isAuthenticated: true }
  } catch (error) {
    console.error('Error loading from storage:', error)
    return { user: null, token: null, isAuthenticated: false }
  }
}

const clearStorage = () => {
  try {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    localStorage.removeItem('isAuthenticated')
  } catch (error) {
    console.error('Error clearing storage:', error)
  }
}

export const useAuthStore = create((set, get) => ({
  ...loadFromStorage(),
  isLoading: false,
  error: null,

  login: async (credentials) => {
    set({ isLoading: true, error: null })
    try {
      const response = await authAPI.login(credentials)
      const { user, access_token } = response.data.data

      console.log('✅ Login successful:', { user, token: access_token })

      saveToStorage(user, access_token)

      set({
        user,
        token: access_token,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      })

      return { success: true }
    } catch (error) {
      console.error('❌ Login error:', error)
      const errorMessage = error.response?.data?.message || 'Ошибка авторизации'
      set({ error: errorMessage, isLoading: false })
      return { success: false, error: errorMessage }
    }
  },

  register: async (userData) => {
    set({ isLoading: true, error: null })
    try {
      const response = await authAPI.register(userData)
      const { user, access_token } = response.data.data

      console.log('✅ Registration successful:', { user, token: access_token })

      saveToStorage(user, access_token)

      set({
        user,
        token: access_token,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      })

      return { success: true }
    } catch (error) {
      console.error('❌ Registration error:', error)
      const errorMessage = error.response?.data?.message || 'Ошибка регистрации'
      set({ error: errorMessage, isLoading: false })
      return { success: false, error: errorMessage }
    }
  },

  logout: async () => {
    try {
      const { token } = get()
      if (token) {
        await authAPI.logout()
      }
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      console.log('🚪 Logging out...')
      clearStorage()
      set({
        user: null,
        token: null,
        isAuthenticated: false,
        error: null,
      })
    }
  },

  checkAuth: async () => {
    const { token, isAuthenticated } = get()

    console.log('🔍 Checking auth:', { hasToken: !!token, isAuthenticated })

    if (!token || !isAuthenticated) {
      console.log('❌ No token or not authenticated')
      clearStorage()
      set({ isAuthenticated: false, user: null, token: null })
      return false
    }

    try {
      const response = await authAPI.me()
      const user = response.data.data


      saveToStorage(user, token)

      set({ user })
      return true
    } catch (error) {
      if (error.response?.status === 401) {
        clearStorage()
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        })
      }
      return false
    }
  },

  updateUser: (userData) => {
    const { token } = get()
    saveToStorage(userData, token)
    set({ user: userData })
  },

  isAdmin: () => {
    const { user } = get()
    return user?.role === 'admin'
  },
}))