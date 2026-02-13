import React from 'react'
import './todotask.css'

function TodoTask({taskName,deleteTask,completeTask}) {
    return(
        <>
        <div className='list-item'>
            <li className='list'>{taskName}</li>
              <div className='btn-group w-50 mr-5 d-flex justify-content-end'>
                <button className="btn btn-success" id='edit-button' onClick={()=>{completeTask(taskName)}}>Completed</button>
                <button className="btn btn-danger" id='delete-button' onClick={()=>{deleteTask(taskName)}}>Delete</button>
              </div>
        </div>
        </>
    )
}
export default TodoTask;