import GoalItem from './GoalItem'

function GoalList({ goals, onDeleteGoal }) {
  return (
    <ol>
      {goals.map((goal) => (
        <GoalItem key={goal.id} goal={goal} onDeleteGoal={onDeleteGoal} />
      ))}
    </ol>
  )
}

export default GoalList