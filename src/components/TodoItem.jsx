import React from "react";
import TodoList from "./TodoList";

const ToDoItem = ({todo,deleteTodo,toggleTodo})=>{
    return(
        <li>
            <span onClick={()=>toggleTodo(todo.id)}>
                 {todo.text}
            </span>
            <button onClick={()=>deleteTodo(todo.id)}>Delete</button>
        </li>
    )
}

export default ToDoItem