import  {useEffect , useState } from "react";

function Form({addTodo,edit,updateTodo}) {

  const[text , setText] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
if(!edit.isEdit){
    addTodo({id : crypto.randomUUID(), text : text})
  }else{
    updateTodo({id : edit.todo.id , text : text})
  }

    setText("") 
  }

  useEffect(()=>{
    setText (edit.todo.text);
  },[edit])


  return (
    <div className="container">
      <form onSubmit={(e) =>handleSubmit(e)}>
        
        <input  required 
           value={(text)} onChange={(e) =>setText(e.target.value)} type="text" placeholder="Enter any text" />
        <button>Submit</button>
      </form>
    </div>
  );
}

export default Form;
