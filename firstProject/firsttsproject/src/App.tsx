


import { useState } from 'react'

import Header from './Components/Header'
import creta from "./assets/creta.png"
import CourseGoalList from './Components/CourseGoalList'
import NewGoal from './Components/NewGoal'

export type CoureseGoaltype = {
  title: string,
  description: string,
  id: number
}

const App = () => {
  const [goals, setGoals] = useState<CoureseGoaltype[]>([])

  function handleAddGoal(goal: string, summary: string) {

    setGoals((prevState) => {
      const newGoal: CoureseGoaltype = {
        id: prevState.length + 1,
        title: goal,
        description: summary
      }

      return [...prevState, newGoal]
    })
  }
  function handleDelete(id: number) {
    setGoals(prevGoals => prevGoals.filter((goal) => goal.id !== id))
  }

  return (
    <div>
      <Header image={{ src: creta, alt: "car image" }}>
        <h1>This is a image of a Car.</h1>
      </Header>
      <NewGoal onAddGoal={handleAddGoal} />
      <CourseGoalList result={goals} onDeleteGoal={handleDelete} />

    </div>
  )
}

export default App
