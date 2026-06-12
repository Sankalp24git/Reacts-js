import React, { useEffect, useState ,useRef} from 'react'
import './Countertimer.css'

function Countertimer() {
  const [time,settime]=useState(0);
  const [isActive,setActive]=useState(false);
  const [isPause,setPause]=useState(false);
  const intervalRef = useRef(null);

  const handleInput=()=>{
    settime(parseInt(event.target.value*60))
  }

  const formatTime=()=>{
    const min = String(Math.floor(time/60)).padStart(2,'0');
    const sec = String(time%60).padStart(2,'0');
    return `${min} : ${sec}`
  }

  const handleStart=()=>{
    setActive(true);
    setPause(false);
  }

  useEffect(()=>{
    if(isActive && !isPause && time>0)
    {
      intervalRef.current = setInterval(()=>{
        settime((prev)=>prev-1)
      },1000)
    }
    else if(time===0)
    {
      clearInterval(intervalRef.current);
      setActive(false);
      alert('Time is Up')
    }
    return ()=> clearInterval(intervalRef.current);
  },[isActive,isPause,time]);

  const handlePause=(()=>{
    setPause(!isPause);
  })

  const handleReset=()=>{
    clearInterval(intervalRef.current);
    setActive(false);
    setPause(false);
    settime(0);
  }

  return (
    <div className='countdown-timer'>
      <h1>Countdown Timer</h1>
      <div className='timer-display'>
        <input type='number' placeholder='Enter time in minutes' onChange={handleInput}/>
        <div>{formatTime()}</div>
      </div>
      <div className='timer-controls'>
        <button onClick={handleStart}disabled={isActive && !isPause}>Start</button>
        <button onClick={handlePause}disabled={!isActive}>{isPause ? 'Resume' : 'Pause'}</button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  )
}

export default Countertimer
