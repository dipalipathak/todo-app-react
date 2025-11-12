import List from "./List.jsx";


const ListGroup = ({removeTodo,todos,editTodo}) => {
  return (
   <div className="p-8">
          
       {todos.map((todo)=>{
        return <List key={todo.id} todo={todo} removeTodo={removeTodo} editTodo={editTodo}/>
       })}
        </div>
  )
}

export default ListGroup