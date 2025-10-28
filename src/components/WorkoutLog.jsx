import React, { useState } from 'react'

const WorkoutLog = ({ onAddWorkout, workouts, onDeleteWorkout }) => {
  const [workout, setWorkout] = useState({
    type: 'Силовая',
    duration: '',
    calories: '',
    date: new Date().toISOString().split('T')[0],
    notes: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (workout.type && workout.duration) {
      onAddWorkout(workout)
      setWorkout({
        type: 'Силовая',
        duration: '',
        calories: '',
        date: new Date().toISOString().split('T')[0],
        notes: ''
      })
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setWorkout(prev => ({ ...prev, [name]: value }))
  }

  // Группировка тренировок по дате
  const workoutsByDate = workouts.reduce((groups, workout) => {
    const date = workout.date
    if (!groups[date]) {
      groups[date] = []
    }
    groups[date].push(workout)
    return groups
  }, {})

  return (
    <div className="page-container">
      <h2>💪 Запись тренировок</h2>

      <div className="workout-log-container">
        <div className="workout-form-section">
          <h3>Добавить тренировку</h3>
          <form onSubmit={handleSubmit} className="workout-form">
            <div className="form-row">
              <div className="form-group">
                <label>Тип тренировки:</label>
                <select name="type" value={workout.type} onChange={handleChange} required>
                  <option value="Силовая">Силовая</option>
                  <option value="Кардио">Кардио</option>
                  <option value="Йога">Йога</option>
                  <option value="Плавание">Плавание</option>
                  <option value="Бег">Бег</option>
                  <option value="Велосипед">Велосипед</option>
                  <option value="Ходьба">Ходьба</option>
                </select>
              </div>

              <div className="form-group">
                <label>Дата:</label>
                <input
                  type="date"
                  name="date"
                  value={workout.date}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Длительность (мин):</label>
                <input
                  type="number"
                  name="duration"
                  value={workout.duration}
                  onChange={handleChange}
                  required
                  min="1"
                />
              </div>

              <div className="form-group">
                <label>Сожженные калории:</label>
                <input
                  type="number"
                  name="calories"
                  value={workout.calories}
                  onChange={handleChange}
                  min="1"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Заметки:</label>
              <textarea
                name="notes"
                value={workout.notes}
                onChange={handleChange}
                rows="3"
                placeholder="Опишите тренировку, упражнения, самочувствие..."
              />
            </div>

            <button type="submit" className="btn-primary">
              Добавить тренировку
            </button>
          </form>
        </div>

        <div className="workout-history-section">
          <h3>История тренировок</h3>
          {Object.keys(workoutsByDate).length > 0 ? (
            <div className="workouts-by-date">
              {Object.entries(workoutsByDate).map(([date, dateWorkouts]) => (
                <div key={date} className="date-group">
                  <h4>{new Date(date).toLocaleDateString('ru-RU', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}</h4>
                  <div className="workouts-list">
                    {dateWorkouts.map(workout => (
                      <div key={workout.id} className="workout-item">
                        <div className="workout-info">
                          <div className="workout-header">
                            <span className="workout-type">{workout.type}</span>
                            <span className={`status ${workout.completed ? 'completed' : 'pending'}`}>
                              {workout.completed ? '✓' : '⏳'}
                            </span>
                          </div>
                          <p>⏱️ {workout.duration} минут</p>
                          {workout.calories && <p>🔥 {workout.calories} калорий</p>}
                          {workout.notes && <p>📝 {workout.notes}</p>}
                        </div>
                        <button 
                          onClick={() => onDeleteWorkout(workout.id)}
                          className="btn-delete"
                        >
                          🗑️
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-data">Тренировок пока нет</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default WorkoutLog