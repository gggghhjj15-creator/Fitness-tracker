import React, { useState } from 'react'

const Nutrition = ({ nutrition, onAddNutrition, onDeleteNutrition }) => {
  const [meal, setMeal] = useState({
    type: 'Завтрак',
    name: '',
    calories: '',
    protein: '',
    carbs: '',
    fats: '',
    time: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (meal.name && meal.calories) {
      onAddNutrition({
        ...meal,
        time: meal.time || new Date().toLocaleTimeString('ru-RU', { 
          hour: '2-digit', minute: '2-digit' 
        })
      })
      setMeal({
        type: 'Завтрак',
        name: '',
        calories: '',
        protein: '',
        carbs: '',
        fats: '',
        time: ''
      })
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setMeal(prev => ({ ...prev, [name]: value }))
  }

  // Группировка по приемам пищи
  const mealsByType = {
    Завтрак: nutrition.filter(item => item.type === 'Завтрак'),
    Обед: nutrition.filter(item => item.type === 'Обед'),
    Ужин: nutrition.filter(item => item.type === 'Ужин'),
    Перекус: nutrition.filter(item => item.type === 'Перекус')
  }

  const totalCalories = nutrition.reduce((sum, item) => sum + parseInt(item.calories || 0), 0)
  const totalProtein = nutrition.reduce((sum, item) => sum + parseInt(item.protein || 0), 0)
  const totalCarbs = nutrition.reduce((sum, item) => sum + parseInt(item.carbs || 0), 0)
  const totalFats = nutrition.reduce((sum, item) => sum + parseInt(item.fats || 0), 0)

  return (
    <div className="page-container">
      <h2>🍎 Питание</h2>
      
      <div className="nutrition-container">
        <div className="nutrition-form-section">
          <h3>Добавить прием пищи</h3>
          <form onSubmit={handleSubmit} className="nutrition-form">
            <div className="form-row">
              <div className="form-group">
                <label>Тип:</label>
                <select name="type" value={meal.type} onChange={handleChange}>
                  <option value="Завтрак">Завтрак</option>
                  <option value="Обед">Обед</option>
                  <option value="Ужин">Ужин</option>
                  <option value="Перекус">Перекус</option>
                </select>
              </div>

              <div className="form-group">
                <label>Время:</label>
                <input
                  type="time"
                  name="time"
                  value={meal.time}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Название блюда:</label>
              <input
                type="text"
                name="name"
                value={meal.name}
                onChange={handleChange}
                required
                placeholder="Овсянка с фруктами..."
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Калории:</label>
                <input
                  type="number"
                  name="calories"
                  value={meal.calories}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Белки (г):</label>
                <input
                  type="number"
                  name="protein"
                  value={meal.protein}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Углеводы (г):</label>
                <input
                  type="number"
                  name="carbs"
                  value={meal.carbs}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Жиры (г):</label>
                <input
                  type="number"
                  name="fats"
                  value={meal.fats}
                  onChange={handleChange}
                />
              </div>
            </div>

            <button type="submit" className="btn-primary">
              Добавить
            </button>
          </form>
        </div>

        <div className="nutrition-stats-section">
          <h3>Статистика за день</h3>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">{totalCalories}</div>
              <div className="stat-label">Калории</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{totalProtein}g</div>
              <div className="stat-label">Белки</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{totalCarbs}g</div>
              <div className="stat-label">Углеводы</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{totalFats}g</div>
              <div className="stat-label">Жиры</div>
            </div>
          </div>
        </div>
      </div>

      <div className="nutrition-list-section">
        <h3>Приемы пищи сегодня</h3>
        {Object.entries(mealsByType).map(([type, items]) => (
          items.length > 0 && (
            <div key={type} className="meal-section">
              <h4>{type}</h4>
              <div className="meal-items">
                {items.map(item => (
                  <div key={item.id} className="meal-item">
                    <div className="meal-info">
                      <div className="meal-header">
                        <span className="meal-name">{item.name}</span>
                        <span className="meal-time">{item.time}</span>
                      </div>
                      <div className="meal-macros">
                        <span>🔥 {item.calories} ккал</span>
                        {item.protein && <span>🥩 {item.protein}г белка</span>}
                        {item.carbs && <span>🍚 {item.carbs}г углей</span>}
                        {item.fats && <span>🥑 {item.fats}г жиров</span>}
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
            </div>
          )
        ))}
        
        {nutrition.length === 0 && (
          <p className="no-data">Приемов пищи пока нет</p>
        )}
      </div>
    </div>
  )
}

export default Nutrition