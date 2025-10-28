import React, { useState } from 'react'

const WorkoutPlan = ({ monthlyPlans, selectedMonths, onUpdatePlan, onUpdateSelectedMonths }) => {
  const [activeMonth, setActiveMonth] = useState('')
  const [plan, setPlan] = useState({
    goal: '',
    targetWorkouts: '',
    targetWeight: '',
    focusArea: '',
    weeklySchedule: '',
    notes: ''
  })

  const allMonths = [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
  ]

  const toggleMonthSelection = (monthName) => {
    let newSelectedMonths
    if (selectedMonths.includes(monthName)) {
      newSelectedMonths = selectedMonths.filter(m => m !== monthName)
    } else if (selectedMonths.length < 3) {
      newSelectedMonths = [...selectedMonths, monthName]
    } else {
      alert('Можно выбрать только 3 месяца для плана')
      return
    }
    onUpdateSelectedMonths(newSelectedMonths)
  }

  const handleMonthSelect = (monthName) => {
    setActiveMonth(monthName)
    if (monthlyPlans[monthName]) {
      setPlan(monthlyPlans[monthName])
    } else {
      setPlan({
        goal: '',
        targetWorkouts: '',
        targetWeight: '',
        focusArea: '',
        weeklySchedule: '',
        notes: ''
      })
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (plan.goal && activeMonth) {
      onUpdatePlan(activeMonth, plan)
      alert(`План для ${activeMonth} сохранен!`)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setPlan(prev => ({ ...prev, [name]: value }))
  }

  return (
    <div className="page-container">
      <h2>🎯 План тренировок</h2>

      <div className="plan-section">
        <h3>Выберите 3 месяца для вашего плана:</h3>
        <div className="selected-months">
          <p>Выбрано: {selectedMonths.length}/3 месяцев</p>
          {selectedMonths.length > 0 && (
            <div className="selected-tags">
              {selectedMonths.map(month => (
                <span key={month} className="selected-tag">
                  {month}
                  <button onClick={() => toggleMonthSelection(month)}>×</button>
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="months-grid">
          {allMonths.map(month => (
            <div
              key={month}
              className={`month-option ${
                selectedMonths.includes(month) ? 'selected' : ''
              } ${selectedMonths.length === 3 && !selectedMonths.includes(month) ? 'disabled' : ''}`}
              onClick={() => toggleMonthSelection(month)}
            >
              {month}
              {monthlyPlans[month] && <span className="plan-indicator">✓</span>}
            </div>
          ))}
        </div>
      </div>

      {selectedMonths.length > 0 && (
        <div className="plan-creation-section">
          <h3>Создайте план для месяца:</h3>
          <div className="month-tabs">
            {selectedMonths.map(monthName => (
              <button
                key={monthName}
                onClick={() => handleMonthSelect(monthName)}
                className={`tab-btn ${activeMonth === monthName ? 'active' : ''}`}
              >
                {monthName}
                {monthlyPlans[monthName] && <span>✓</span>}
              </button>
            ))}
          </div>

          {activeMonth && (
            <form onSubmit={handleSubmit} className="plan-form">
              <div className="form-group">
                <label>Цель месяца:</label>
                <input
                  type="text"
                  name="goal"
                  value={plan.goal}
                  onChange={handleChange}
                  required
                  placeholder="Например: похудеть на 5 кг"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Целевое количество тренировок:</label>
                  <input
                    type="number"
                    name="targetWorkouts"
                    value={plan.targetWorkouts}
                    onChange={handleChange}
                    placeholder="12-20"
                  />
                </div>

                <div className="form-group">
                  <label>Целевой вес (кг):</label>
                  <input
                    type="number"
                    name="targetWeight"
                    value={plan.targetWeight}
                    onChange={handleChange}
                    placeholder="Желаемый вес"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Основное направление:</label>
                <select name="focusArea" value={plan.focusArea} onChange={handleChange}>
                  <option value="">Выберите направление</option>
                  <option value="Сила">Сила</option>
                  <option value="Кардио">Кардио</option>
                  <option value="Похудение">Похудение</option>
                  <option value="Масса">Набор массы</option>
                  <option value="Выносливость">Выносливость</option>
                </select>
              </div>

              <div className="form-group">
                <label>Расписание тренировок:</label>
                <textarea
                  name="weeklySchedule"
                  value={plan.weeklySchedule}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Пн-Ср-Пт: силовые, Вт-Чт: кардио..."
                />
              </div>

              <div className="form-group">
                <label>Заметки:</label>
                <textarea
                  name="notes"
                  value={plan.notes}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Дополнительные цели и заметки..."
                />
              </div>

              <button type="submit" className="btn-primary">
                Сохранить план для {activeMonth}
              </button>
            </form>
          )}
        </div>
      )}

      {selectedMonths.length > 0 && (
        <div className="plans-overview">
          <h3>Ваш 3-месячный план:</h3>
          <div className="plans-grid">
            {selectedMonths.map(monthName => (
              <div key={monthName} className="plan-card">
                <h4>{monthName}</h4>
                {monthlyPlans[monthName] ? (
                  <div className="plan-details">
                    <p><strong>Цель:</strong> {monthlyPlans[monthName].goal}</p>
                    {monthlyPlans[monthName].targetWorkouts && (
                      <p><strong>Тренировок:</strong> {monthlyPlans[monthName].targetWorkouts}</p>
                    )}
                    {monthlyPlans[monthName].targetWeight && (
                      <p><strong>Целевой вес:</strong> {monthlyPlans[monthName].targetWeight} кг</p>
                    )}
                    {monthlyPlans[monthName].focusArea && (
                      <p><strong>Направление:</strong> {monthlyPlans[monthName].focusArea}</p>
                    )}
                    <button 
                      onClick={() => handleMonthSelect(monthName)}
                      className="btn-edit"
                    >
                      Редактировать
                    </button>
                  </div>
                ) : (
                  <p className="no-plan">План не создан</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default WorkoutPlan