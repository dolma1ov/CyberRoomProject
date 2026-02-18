import React from 'react'
import { Check } from 'lucide-react'
import { Card } from '../common/Card'
import './ComputerCard.css'

export const ComputerCard = ({ computer, selected, onSelect }) => {
  return (
    <Card
      className={`computer-card ${selected ? 'computer-card-selected' : ''}`}
      hoverable
      onClick={onSelect}
    >
      {selected && (
        <div className="selected-badge">
          <Check size={16} />
          Выбрано
        </div>
      )}

      <div className="computer-header">
        <h3 className="computer-name">{computer.name}</h3>
        <div className="computer-price">
          <span className="price-amount">{computer.price_per_hour}</span>
          <span className="price-currency">₽/час</span>
        </div>
      </div>

      <p className="computer-description">{computer.description}</p>

      {computer.specifications && (
        <div className="computer-specs">
          <div className="spec-item">
            <span className="spec-label">CPU:</span>
            <span className="spec-value">{computer.specifications.cpu}</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">GPU:</span>
            <span className="spec-value">{computer.specifications.gpu}</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">RAM:</span>
            <span className="spec-value">{computer.specifications.ram}</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Монитор:</span>
            <span className="spec-value">{computer.specifications.monitor}</span>
          </div>
        </div>
      )}

      <div className={`computer-status status-${computer.status}`}>
        {computer.status === 'available' && '✓ Доступен'}
        {computer.status === 'occupied' && '● Занят'}
        {computer.status === 'maintenance' && '⚠ На обслуживании'}
      </div>
    </Card>
  )
}