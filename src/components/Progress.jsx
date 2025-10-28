import React from 'react'

const Progress = ({ workouts, nutrition, selectedMonths, monthlyPlans }) => {
  const getMonthlyStats = () => {
    if (selectedMonths.length === 0) return []

    const monthNumbers = {
      'Январь': 0, 'Февраль': 1, 'Март': 2, 'Апрель': 3, 'Май': 4, 'Июнь': 5,
      'Июль': 6, 'Август': 7, 'Сентябрь': 8, 'Октябрь': 9, 'Ноябрь': 10, 'Декабрь': 11
    }

    const currentYear = new Date().getFullYear()
    
    return selectedMonths.map(monthName => {
      const monthNumber = monthNumbers[monthName]
      const monthWorkouts = workouts.filter(workout => {
        const workoutDate = new Date(workout.date)
        return workoutDate.getFullYear() === currentYear && 
               workoutDate.getMonth() === monthNumber
      })
      
      const totalDuration = monthWorkouts.reduce((sum, w) => sum + parseInt(w.duration || 0), 0)
      const totalCalories = monthWorkouts.reduce((sum, w) => sum + (parseInt(w.calories) || 0), 0)
      const completedWorkouts = monthWorkouts.filter(w => w.completed).length
      const plan = monthlyPlans[monthName]
      const targetWorkouts = plan ? parseInt(plan.targetWorkouts) || 0 : 0
      const completionRate = targetWorkouts > 0 ? (completedWorkouts / targetWorkouts) * 100 : 0
      
      return {
        name: monthName,
        workouts: monthWorkouts.length,
        completed: completedWorkouts,
        duration: totalDuration,
        calories: totalCalories,
        target: targetWorkouts,
        completionRate: completionRate,
        plan: plan
      }
    })
  }

  const monthlyStats = getMonthlyStats()
  const totalWorkouts = workouts.length
  const completedWorkouts = workouts.filter(w => w.completed).length
  const totalTrainingTime = workouts.reduce((sum, w) => sum + parseInt(w.duration || 0), 0)
  const totalCaloriesBurned = workouts.reduce((sum, w) => sum + (parseInt(w.calories) || 0), 0)

  return (
    <div className="page-container">
      <h2>📊 Прогресс</h2>

      <div className="overall-stats">
        <h3>Общая статистика</h3>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{totalWorkouts}</div>
            <div className="stat-label">Всего тренировок</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{completedWorkouts}</div>
            <div className="stat-label">Выполнено</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{totalTrainingTime}</div>
            <div className="stat-label">Минут тренировок</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{totalCaloriesBurned}</div>
            <div className="stat-label">Сожжено калорий</div>
          </div>
        </div>
      </div>

      {selectedMonths.length > 0 ? (
        <div className="monthly-progress">
          <h3>Прогресс по вашему плану</h3>
          <div className="progress-list">
            {monthlyStats.map((month, index) => (
              <div key={index} className="progress-item">
                <div className="progress-header">
                  <h4>{month.name}</h4>
                  <span className="completion-rate">
                    {month.completionRate.toFixed(0)}%
                  </span>
                </div>
                
                {month.plan && (
                  <div className="plan-info">
                    <p><strong>Цель:</strong> {month.plan.goal}</p>
                  </div>
                )}

                <div className="progress-stats">
                  <div className="progress-stat">
                    <span>Тренировок:</span>
                    <span>{month.completed}/{month.target || '?'}</span>
                  </div>
                  <div className="progress-stat">
                    <span>Время:</span>
                    <span>{month.duration} мин</span>
                  </div>
                  <div className="progress-stat">
                    <span>Калории:</span>
                    <span>{month.calories}</span>
                  </div>
                </div>

                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{ width: `${Math.min(month.completionRate, 100)}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="no-plan-message">
          <p>Выберите месяцы в разделе "План" для отслеживания прогресса</p>
        </div>
      )}

      <div className="recent-workouts">
        <h3>Последние тренировки</h3>
        {workouts.slice(-5).reverse().map(workout => (
          <div key={workout.id} className="recent-workout">
            <div className="workout-type">{workout.type}</div>
            <div className="workout-details">
              <span>{workout.duration} мин</span>
              {workout.calories && <span>🔥 {workout.calories}</span>}
              <span className={`status ${workout.completed ? 'completed' : 'pending'}`}>
                {workout.completed ? '✓ Выполнено' : '⏳ Ожидает'}
              </span>
            </div>
          </div>
        ))}
        {workouts.length === 0 && <p className="no-data">Тренировок пока нет</p>}
      </div>
    </div>
  )
}

export default Progress