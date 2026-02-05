import './App.css';
import { useState,useEffect } from 'react';

function App() {
  const [msg,setMsg]=useState("");

  useEffect(()=>{
    fetch("http://localhost:5000/api/test")
    .then(res=>res.json())
    .then(data=>setMsg(data.message));
  },[]);

  return (
    <div className="App">
      <h1>Rapid Service Booking Platform</h1>
      <p>{msg}</p>    
    </div>
  );
}

export default App;
