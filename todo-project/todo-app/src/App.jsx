 
 import './App.css';
 import {useState} from 'react';
 import Header from  "./components/Header.jsx";
 import Todolist from "./components/Todolist.jsx";
 import Todoform from "./components/Todoform.jsx";
  

 function App(){
const [todos , setTodos] = useState([]);
const [theme, setTheme] = useState('light');

function toggleTheme(){
  if(theme === 'light'){
    setTheme('dark');
  }
  else{
    setTheme('light');
  }
}

function addTodo(task){
   console.log(task);
   const updatedTask = [...todos , task ];
   console.log(updatedTask);
   setTodos(updatedTask);

}

function deleteTodo(index){
 const updatedTodos = todos.filter((todo, i) => i !== index);
  setTodos(updatedTodos);
}
  return(
<div className={theme}>

    <Header theme={theme} toggleTheme={toggleTheme}/>
    <br/>
    <br/>
    <Todoform addTodo={addTodo}/>
    <br/>
    <Todolist todos={todos} deleteTodo={deleteTodo}/>

</div>
     
  )
 }
 export default App;
 