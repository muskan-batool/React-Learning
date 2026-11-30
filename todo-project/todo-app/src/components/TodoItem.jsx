function TodoItem(props){
    return(
        <div style={{
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '7px',
  padding: '5px',
  margin: '5px',
  border: '1px solid gray',
  borderRadius: '8px'
}}>
        <input type="checkbox" />
         <p>{props.task}</p>
        <button style={{padding : '8px', margin: '5px', backgroundColor :'red',borderRadius: '8px', color: 'white'}} onClick={() => props.deleteTodo(props.index)}> Delete </button>
        
        </div>
         
    ) 

}
export default TodoItem;