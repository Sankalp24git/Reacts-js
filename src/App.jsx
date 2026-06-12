import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Countertimer from './Components/CounterTimer/Countertimer'
import HookUseRef from './HookUseRef'
import HookUseRef2 from './HookUseRef2'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <HookUseRef2/>
    </>
  )
}

export default App
