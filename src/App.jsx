import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import Nutrition from './components/Nutrition'
import WorkoutPlan from './components/WorkoutPlan'
import DailyPlan from './components/DailyPlan'
import Progress from './components/Progress'
import WorkoutLog from './components/WorkoutLog'
import './index.css'

function App() {
  const [activeTab, setActiveTab] = useState('daily')
  const [workouts, setWorkouts] = useState([])
  const [nutrition, setNutrition] = useState([])
  const [monthlyPlans, setMonthlyPlans] = useState({})
  const [selectedMonths, setSelectedMonths] = useState([])

  // Загрузка данных из localStorage
  useEffect(() => {
    const savedWorkouts = localStorage.getItem('fitnessWorkouts')
    const savedNutrition = localStorage.getItem('fitnessNutrition')
    const savedPlans = localStorage.getItem('fitnessMonthlyPlans')
    const savedSelectedMonths = localStorage.getItem('fitnessSelectedMonths')

    if (savedWorkouts) setWorkouts(JSON.parse(savedWorkouts))
    if (savedNutrition) setNutrition(JSON.parse(savedNutrition))
    if (savedPlans) setMonthlyPlans(JSON.parse(savedPlans))
    if (savedSelectedMonths) setSelectedMonths(JSON.parse(savedSelectedMonths))
  }, [])

  // Сохранение данных в localStorage
  useEffect(() => {
    localStorage.setItem('fitnessWorkouts', JSON.stringify(workouts))
  }, [workouts])

  useEffect(() => {
    localStorage.setItem('fitnessNutrition', JSON.stringify(nutrition))
  }, [nutrition])

  useEffect(() => {
    localStorage.setItem('fitnessMonthlyPlans', JSON.stringify(monthlyPlans))
  }, [monthlyPlans])

  useEffect(() => {
    localStorage.setItem('fitnessSelectedMonths', JSON.stringify(selectedMonths))
  }, [selectedMonths])

  // Функции для тренировок
  const addWorkout = (workout) => {
    const newWorkout = {
      ...workout,
      id: Date.now(),
      completed: false
    }
    setWorkouts([...workouts, newWorkout])
  }

  const deleteWorkout = (id) => {
    setWorkouts(workouts.filter(workout => workout.id !== id))
  }

  const toggleWorkoutCompletion = (id) => {
    setWorkouts(workouts.map(workout => 
      workout.id === id ? { ...workout, completed: !workout.completed } : workout
    ))
  }

  // Функции для питания
  const addNutrition = (item) => {
    setNutrition([...nutrition, { ...item, id: Date.now() }])
  }

  const deleteNutrition = (id) => {
    setNutrition(nutrition.filter(item => item.id !== id))
  }

  // Функции для планов
  const updateMonthlyPlan = (month, plan) => {
    setMonthlyPlans({
      ...monthlyPlans,
      [month]: plan
    })
  }

  const updateSelectedMonths = (months) => {
    setSelectedMonths(months)
  }

  // Рендер активной вкладки
  const renderActiveTab = () => {
    switch (activeTab) {
      case 'nutrition':
        return (
          <Nutrition 
            nutrition={nutrition}
            onAddNutrition={addNutrition}
            onDeleteNutrition={deleteNutrition}
          />
        )
      case 'workoutPlan':
        return (
          <WorkoutPlan 
            monthlyPlans={monthlyPlans}
            selectedMonths={selectedMonths}
            onUpdatePlan={updateMonthlyPlan}
            onUpdateSelectedMonths={updateSelectedMonths}
          />
        )
      case 'daily':
        return (
          <DailyPlan 
            workouts={workouts}
            nutrition={nutrition}
            onToggleWorkoutCompletion={toggleWorkoutCompletion}
            onDeleteWorkout={deleteWorkout}
            onDeleteNutrition={deleteNutrition}
          />
        )
      case 'progress':
        return (
          <Progress 
            workouts={workouts}
            nutrition={nutrition}
            selectedMonths={selectedMonths}
            monthlyPlans={monthlyPlans}
          />
        )
      case 'workoutLog':
        return (
          <WorkoutLog 
            onAddWorkout={addWorkout}
            workouts={workouts}
            onDeleteWorkout={deleteWorkout}
          />
        )
      default:
        return <DailyPlan />
    }
  }

  return (
    <div className="app">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="main-content">
        {renderActiveTab()}
      </main>
    </div>
  )
}

export default App