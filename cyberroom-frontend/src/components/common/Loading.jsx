import React from 'react'
import './Loading.css'

export const Loading = ({ fullScreen = false, text = 'Загрузка...' }) => {
  if (fullScreen) {
    return (
      <div className="loading-fullscreen">
        <div className="loading-content">
          <div className="loading-spinner-large" />
          <p className="loading-text">{text}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="loading-inline">
      <div className="loading-spinner-small" />
      <span>{text}</span>
    </div>
  )
}