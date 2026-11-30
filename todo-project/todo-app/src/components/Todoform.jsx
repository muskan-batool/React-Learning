import {useState} from 'react';

function Todoform(props) {
    const[task , setTask]= useState('')

    function handleSubmit(e){
     e.preventDefault();
    props.addTodo(task);
     setTask('');
    }
    return(
        <form onSubmit={handleSubmit}>
            <input type="text" value ={task} placeholder="Enter your Task" onChange={(e) => setTask(e.target.value)}/>
            <button style={{padding:'5px',margin:'5px',boxRadius:'6px',backgroundColor:'blueviolet',color:'white',borderRadius:'8px'}}>Add Task</button>
        </form>
    )
}
export default Todoform;