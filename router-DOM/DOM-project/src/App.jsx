import { Routes, Route } from 'react-router';

import Home from './components/home.jsx';
import About from './components/About.jsx';
import Profile from './components/profile.jsx';

 function App(){
  return(
    
    <Routes>
      <Route path="/" element = {<Home />}/>
      <Route path="/about" element = {<About />}/>
      <Route path="/profile" element = {<Profile />}/>
      
    </Routes>
    
   
  );
 }
 export default App;