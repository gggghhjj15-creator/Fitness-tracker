import React from 'react'

const DailyPlan = ({ workouts, nutrition, onToggleWorkoutCompletion, onDeleteWorkout, onDeleteNutrition }) => {
  const today = new Date().toLocaleDateString('ru-RU', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  const todayWorkouts = workouts.filter(workout => {
    const workoutDate = new Date(workout.date).toDateString()
    const todayDate = new Date().toDateString()
    return workoutDate === todayDate
  })

  const todayNutrition = nutrition.filter(item => {
    // Предполагаем, что питание добавляется на текущий день
    return true
  })

  const completedWorkouts = todayWorkouts.filter(w => w.completed).length
  const totalCalories = todayNutrition.reduce((sum, item) => sum + parseInt(item.calories || 0), 0)

  return (
    <div className="page-container">
      <div className="daily-header">
        <h2>📅 Сегодня</h2>
        <p className="date">{today}</p>
      </div>

      <div className="daily-stats">
        <div className="stat-item">
          <div className="stat-number">{completedWorkouts}/{todayWorkouts.length}</div>
          <div className="stat-label">Тренировок выполнено</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">{totalCalories}</div>
          <div className="stat-label">Калорий потреблено</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">{todayNutrition.length}</div>
          <div className="stat-label">Приемов пищи</div>
        </div>
      </div>

      <div className="daily-sections">
        <div className="daily-section">
          <h3>🏋️ Тренировки на сегодня</h3>
          {todayWorkouts.length > 0 ? (
            <div className="workouts-list">
              {todayWorkouts.map(workout => (
                <div key={workout.id} className={`workout-item ${workout.completed ? 'completed' : ''}`}>
                  <div className="workout-info">
                    <h4>{workout.type}</h4>
                    <p>⏱️ {workout.duration} минут</p>
                    {workout.calories && <p>🔥 {workout.calories} калорий</p>}
                    {workout.notes && <p>📝 {workout.notes}</p>}
                  </div>
                  <div className="workout-actions">
                    <button
                      onClick={() => onToggleWorkoutCompletion(workout.id)}
                      className={`btn-complete ${workout.completed ? 'completed' : ''}`}
                    >
                      {workout.completed ? '✓ Выполнено' : 'Выполнить'}
                    </button>
                    <button 
                      onClick={() => onDeleteWorkout(workout.id)}
                      className="btn-delete"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-data">На сегодня тренировок не запланировано</p>
          )}
        </div>

        <div className="daily-section">
          <h3>🍎 Питание сегодня</h3>
          {todayNutrition.length > 0 ? (
            <div className="nutrition-list">
              {todayNutrition.map(item => (
                <div key={item.id} className="nutrition-item">
                  <div className="nutrition-info">
                    <div className="meal-header">
                      <span className="meal-type">{item.type}</span>
                      <span className="meal-time">{item.time}</span>
                    </div>
                    <p className="meal-name">{item.name}</p>
                    <div className="meal-macros">
                      <span>🔥 {item.calories} ккал</span>
                      {item.protein && <span>🥩 {item.protein}г</span>}
                      {item.carbs && <span>🍚 {item.carbs}г</span>}
                      {item.fats && <span>🥑 {item.fats}г</span>}
                    </div>
                  </div>
                  <button 
                    onClick={() => onDeleteNutrition(item.id)}
                    className="btn-delete"
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-data">Приемов пищи пока нет</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default DailyPlan