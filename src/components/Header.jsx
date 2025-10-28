import React from 'react'

const Header = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'daily', label: '📅 Сегодня', icon: '📅' },
    { id: 'workoutLog', label: '💪 Тренировки', icon: '💪' },
    { id: 'nutrition', label: '🍎 Питание', icon: '🍎' },
    { id: 'workoutPlan', label: '🎯 План', icon: '🎯' },
    { id: 'progress', label: '📊 Прогресс', icon: '📊' }
  ]

  return (
    <header className="header">
      <div className="header-content">
        <h1 className="logo">💪 Фитнес-Трекер</h1>
        <nav className="navigation">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`nav-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => onTabChange(tab.id)}
            >
              <span className="nav-icon">{tab.icon}</span>
              <span className="nav-label">{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Header