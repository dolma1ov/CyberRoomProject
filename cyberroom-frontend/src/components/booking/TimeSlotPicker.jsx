import React from 'react'
import { Card } from '../common/Card'
import './TimeSlotPicker.css'

export const TimeSlotPicker = ({ slots, selectedSlot, onSelectSlot }) => {
  if (slots.length === 0) {
    return (
      <Card className="time-slots-empty">
        <p>На выбранную дату нет доступных слотов</p>
      </Card>
    )
  }

  return (
    <Card className="time-slots-card">
      <h3>Доступные временные слоты</h3>
      <div className="time-slots-grid">
        {slots.map((slot, index) => (
          <button
            key={index}
            className={`time-slot ${
              selectedSlot?.timestamp === slot.timestamp ? 'time-slot-selected' : ''
            }`}
            onClick={() => onSelectSlot(slot)}
          >
            <div className="time-slot-time">{slot.start}</div>
          </button>
        ))}
      </div>
    </Card>
  )
}