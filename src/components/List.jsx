import React from 'react';


const List=({removeTodo, todo ,editTodo})=>{

  
  return(
    <div className="list">
      <ul className="list-item-btn">
        <li className="list-item">
          <p>{todo.id}</p>
        <h1>{todo.text}</h1>
        <span>
          <button className="btn1" onClick={()=>editTodo(todo)}>Edit</button>
          <button className="btn2" onClick={()=>removeTodo(todo.id)} >Delete</button>
        </span>
        </li>
      </ul>
    </div>
  )
}
export default List;