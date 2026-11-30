 import { useRef } from 'react';

function App() {
  const myRef = useRef(0);

  function handleClick() {
    myRef.current++;
    console.log(myRef.current);
  }

  return (
    <>
      <h1>useRef Practice</h1>
      <button onClick={handleClick}>Increase</button>
    </>
  );
}

export default App;