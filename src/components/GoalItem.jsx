import '../App.css'



function GoalItem( {goal,onDeleteGoal}) {

    
    

    // function handleGoal(){
    //     onSetGoal(goal)
    // }


    return(

            <li>
        
               <span> {goal.theGoals} </span>
               <button onClick={() => onDeleteGoal(goal.id)} >❌</button>            
        
            </li> 


        

    )
}

export default GoalItem