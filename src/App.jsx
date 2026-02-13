import { useState } from 'react'
import React from 'react'
import './App.css'
import TodoTask from './components/todotask'

function App() {

  const [newTask, setNewTask] = useState("");
  const [myTasks, setMyTasks] = useState(["React JS Notes"])
  const [completedTasks, setCompletedTask] = useState([])

  function handleInput(e) {
    let newValue = e.target.value;
    setNewTask(newValue);
  }
  function addTask(){
    setMyTasks(prev => [...prev, newTask]);
    setNewTask("")
  }

  function deleteTask(taskName)
  {
    let afterDeletionTask = myTasks.filter(x=>x!=taskName)
    setMyTasks(afterDeletionTask)
  }
  
  function completeTask(taskName)
  {
    let completedTask = myTasks.filter(x => x == taskName)
    let afterFiltering = myTasks.filter(x => x != taskName)
    setMyTasks(afterFiltering)
    setCompletedTask(prev => [...prev, completedTask[0]]);
    
  }

  
  return (
    <div className='Main-content'>
      <div className='todo-main-content justify-content-center align-items-center'>
        <div className='todo-list '>
          <h3>My TO-DO List</h3>

          <div className='add-task'>
            <div className="form-floating w-75">
              <input type="text" className="form-control" id="floatingInput" placeholder="text" onChange={(e) => {
                handleInput(e)
              }} value={newTask} required/>
              <label htmlFor="floatingInput">Enter Your TO-DO List</label>
            </div>
            <button className="btn btn-primary" id='add-button' onClick={()=>{
              addTask()
            }} required>+</button>
          </div>
          <div className='completeTask'>To be Complete Tasks</div>
          <ul className='task-list mt-3'>
            {
              myTasks.map((task, index) =>
                <TodoTask key={index} taskName={task} deleteTask={deleteTask} completeTask={completeTask} /> )
            }
          </ul>

<br />
<hr />

          <div className='completeTask'>Completed Tasks</div>
          <ul className='task-list mt-3'>
            {
              completedTasks.map((task, index) =>
                <TodoTask key={index} taskName={task} /> )
            }
          </ul>

        </div>
      </div>
    </div>
  )
}

export default App
