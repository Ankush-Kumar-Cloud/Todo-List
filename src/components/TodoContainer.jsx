import TodoItem from "./TodoItem";
import styles from './TodoItems.module.css';



const TodoContainer = ({todoItems, onDeleteClick}) =>{
  return <> 
  <div className= {styles.TodoContainer}>
    {todoItems.map((item,index)=>( 
      
      <TodoItem key={index} todoDate={item.dueDate}
    todoName={item.name} onDeleteClick = {onDeleteClick}></TodoItem>))}
  </div>


  </>
}

export default TodoContainer;