import { useState } from 'react'
import '../App.css'
import GoalItem from './GoalItem'



function GoalInput( { onAddGoal, }) {

    const [theGoals, setTheGoals] = useState('')


    function handleSubmit(e) {
        e.preventDefault()
        if(!theGoals.trim()) return;

        const myGoal = {theGoals: theGoals.trim(), id: Date.now()}

        onAddGoal(myGoal)


        setTheGoals('')

    }



    return(
        <form onSubmit={handleSubmit} className="my-inputs">
            <input type="text" 
            value={theGoals}  
            placeholder="Enter a Goal"
            onChange={(e) => setTheGoals(e.target.value)}
            />
            <button>ADD</button>
            
        </form>

    )

}

export default GoalInput