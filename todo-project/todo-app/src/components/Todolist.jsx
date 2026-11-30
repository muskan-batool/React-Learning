import TodoItem from './TodoItem';

function Todolist(props){
  return(
    props.todos.map((todo, index) => {
      return <TodoItem 
        key={index} 
        task={todo} 
        index={index} 
        deleteTodo={props.deleteTodo} 
      />
    })
  )
}
export default Todolist;