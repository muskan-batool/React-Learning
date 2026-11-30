 import useCounter from "./useCounter";
 
 function App(){
  const {count , increase } = useCounter();

  return(
    <>
    <h1>{count}</h1>
    <button onClick={increase}>click</button>
    </>
  )
 }
 export default App;