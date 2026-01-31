import { useState } from "react";

const TodoInput =({addTodo})=>{
    const [text,setText] = useState("")

    const handleSubmit =(e)=>{
        e.preventDefault()
        if (!text.trim()) return
        addTodo(text)
        setText("")
    }
    return(
        <form onSubmit={handleSubmit}>
            <input 
            type="text"
            placeholder="Add a Task"
            value={text}
            onChange={(e)=>setText(e.target.value)}/>
            <button> Add </button>
        </form>
    )
}

export default TodoInput