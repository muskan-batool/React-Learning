 import {useState, useEffect} from 'react';
 
 
 function App(){
   const [hour,setHour] = useState('');
 const [mins,setMins] = useState('');
 const [secs, setSecs] = useState('');
 const [timeleft,setTimeleft] = useState(0);
const [isRunning , setIsRunning] = useState(false);
 function startTimer(){
  const totalSeconds = Number(hour)*3600 +Number(mins)*60 +Number(secs);

  setTimeleft(totalSeconds);
  setIsRunning(true);
 }

 function pauseTimer(){
  setIsRunning(false);
 }

 function resumeTimer(){
  if(timeleft > 0){
    setIsRunning(true);
  }
}

function resetTimer(){
   const totalSeconds =
    Number(hour) * 3600 +
    Number(mins) * 60 +
    Number(secs);

  setIsRunning(false);
  setTimeleft(totalSeconds);
}
useEffect(() => {
  if (!isRunning || timeleft === 0) {
    return;
  }

  const interval = setInterval(() => {
    setTimeleft((prev) => prev - 1);
  }, 1000);

  return () => {
    clearInterval(interval);
  };

}, [isRunning, timeleft]);

const displayHours = Math.floor(timeleft / 3600);

const displayMinutes = Math.floor((timeleft % 3600) / 60);

const displaySeconds = timeleft % 60;
  return (
    <>
    <h1>Countdown Timer</h1>
    <input
  type="number"
  placeholder="enter hours"
  value={hour}
  onChange={(e) => setHour(e.target.value)}
/>

<input
  type="number"
  placeholder="enter minutes"
  value={mins}
  onChange={(e) => setMins(e.target.value)}
/>

<input
  type="number"
  placeholder="enter secs"
  value={secs}
  onChange={(e) => setSecs(e.target.value)}
/>
    <h2>
  {String(displayHours).padStart(2, '0')}:
  {String(displayMinutes).padStart(2, '0')}:
  {String(displaySeconds).padStart(2, '0')}
</h2>
    <button onClick={startTimer}>Start</button>
    <button onClick={pauseTimer}>Pause</button>
    <button onClick={resumeTimer}>Resume</button>
    <button onClick={resetTimer}>Reset</button>

    </>
  )
 }
 export default App;