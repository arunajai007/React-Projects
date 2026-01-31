import TodoItem from "./TodoItem";

const TodoList = ({todos,deleteTodo,toggleTodo})=>{
    if(todos.length === 0){
        return <p> No Tasks Yet </p>
    }
    return(
        <ul>
            {todos.map((todo)=>(
                <TodoItem key ={todo.id} 
                todo ={todo}
                deleteTodo = {deleteTodo} 
                toggleTodo = {toggleTodo}/>
            ))}
        </ul>
  
    )
}

export default TodoList