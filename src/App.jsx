
import AppName from "./components/AppName"
import AddToDo from "./components/AddTodo";
import TodoContainer from "./components/TodoContainer";
import WelcomeMessage from "./components/WelcomMessage";

import "./App.css";
import { useState } from "react";

function App() {

  const [todoItems, setTodoItems] = useState([]);

  const handleNewItem = (itemName, itemDueDate) => {

    const newTodoItem = [...todoItems, {name: itemName, 
      dueDate: itemDueDate}];
    setTodoItems(newTodoItem);    

  };

  const handleDeleteItem = (todoItemName) => {

    const newTodoItems = todoItems.filter((item) => item.name != todoItemName);
    setTodoItems(newTodoItems);

  };



  return (
    <center className='todo-container'>
      <AppName/>
      <AddToDo onNewItem={handleNewItem}/>
      {todoItems.length === 0 && <WelcomeMessage></WelcomeMessage>}      
      <TodoContainer todoItems={todoItems} onDeleteClick = {handleDeleteItem}></TodoContainer>            
      
    </center>
  )
}

export default App;

