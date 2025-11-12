import Nav from "./components/Nav.jsx";
import Form from "./components/Form.jsx";
import ListGroup from "./components/ListGroup.jsx";

import { useState } from "react";


const App = () => {

const[theme , setTheme] = useState(true)

const [todos, setTodos] = useState([])

const [edit, setEdit] = useState({
  todo:{ },
  isEdit:false
})
 

const ChangeTheme = () => {
  if(theme){
    setTheme(false)
  }else{
    setTheme(true)
  }
}

const addTodo = ((newTodo) =>{
  setTodos([newTodo, ...todos])
})

// const changeTheme =() => setTheme(theme ? false : true)

 const editTodo = ((todo)=>{
  setEdit({
    todo:todo,
    isEdit:true
  })
 })


const updateTodo = (updatedTodo) =>{
  setTodos(todos.map(todo => todo.id===updatedTodo.id ? updatedTodo : todo))
  setEdit({todo:{},isEdit:false})
}

const removeTodo = (id) =>{
  setTodos(todos.filter(todo =>{
    if(todo.id!==id){
      return todo
    }
  }))
}



  
  return (
    <>
      <Nav ChangeTheme={ChangeTheme} />
    <div className= {theme ? "min-h-screen bg-white" : "min-h-screen bg-blue-100"}>
      
      <Form  addTodo={addTodo} edit={edit} updateTodo={updateTodo} />
      <ListGroup todos = {todos} removeTodo={removeTodo} editTodo={editTodo} />
      </div>
    </>
  );
};

export default App;
