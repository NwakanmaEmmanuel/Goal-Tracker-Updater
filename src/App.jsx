
import './App.css'
import GoalText from './components/GoalText'
import GoalInput from './components/GOalInput'
import GoalList from './components/GoalList'
import { useState } from 'react'

function App() {

  const [goals, setGoals] = useState([])
  // const [emptyGoal, setEmptyGoal] = useState(false)
  
  function handleAddGoals(goal) {
    setGoals((prevgoals) => [...prevgoals, goal])
  }

  function handleDeleteGoal(id) {
    setGoals((prevgoals) => prevgoals.filter((goal) => goal.id !== id))
  }
  

  return (
    <>
    <GoalText>My Goal Tracker</GoalText>
    <GoalInput 
      onAddGoal={handleAddGoals} />
    <GoalList onDeleteGoal={handleDeleteGoal}  goals={goals}/>
    </>
  )
}

export default App
