 import React, { useState } from 'react'

function TodoApp() {
    const [app,setApp]=useState([])
    const [input,setInput]=useState('')
    const [date,setDate]=useState('')
    const addTodo=()=>{
        if(input&&date.trim()){
            setApp([...app, [ input, date ]])
            setInput('')
            setDate('')
    
        }
    }
  return (
   <>
<div className='container'>
<h1>Todo App</h1>
<input type="text"
value={input} 
onChange={(eve)=>setInput(eve.target.value)}
placeholder='todo item'
/>
<h1>Target Date</h1>
<input type="date"
value={date}
onChange={(eve)=>setDate(eve.target.value)} 
/>

<button onClick={addTodo} className='button'>Add</button>
</div>

<div className='table'>
 <table border={1}>
        <thead>
          <tr>
            <th>NUMBER</th>
            <th>MY TODO LISTS</th>
            <th>TARGET DATE</th>
            <th>ACTION</th>
            <th>ACTION</th>
          </tr>
        </thead>
        <tbody>
          {app.map((todo,index)=>(
             <tr key={index}>
              <td>{index+1}</td>
              <td>{todo[0]}</td>
              <td>{todo[1]}</td>
              <td><button className='edit'>Edit</button></td>
              <td><button className='delete'>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>

   </>
  )
}

export default TodoApp