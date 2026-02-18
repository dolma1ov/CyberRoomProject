import React, { useEffect, useState } from 'react'
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react'
import './Toast.css'

export const Toast = ({ 
  message, 
  type = 'success', 
  duration = 5000, 
  onClose 
}) => {
  const [progress, setProgress] = useState(100)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev - (100 / (duration / 100))
        if (newProgress <= 0) {
          clearInterval(interval)
          handleClose()
          return 0
        }
        return newProgress
      })
    }, 100)

    return () => clearInterval(interval)
  }, [duration])

  const handleClose = () => {
    setIsVisible(false)
    setTimeout(() => {
      onClose()
    }, 300)
  }

  const icons = {
    success: <CheckCircle size={24} />,
    error: <AlertCircle size={24} />,
    warning: <AlertTriangle size={24} />,
    info: <Info size={24} />,
  }

  return (
    <div className={`toast toast-${type} ${isVisible ? 'toast-visible' : 'toast-hidden'}`}>
      <div className="toast-content">
        <div className="toast-icon">{icons[type]}</div>
        <div className="toast-message">{message}</div>
        <button className="toast-close" onClick={handleClose}>
          <X size={18} />
        </button>
      </div>
      <div className="toast-progress-bar">
        <div 
          className="toast-progress-fill" 
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}