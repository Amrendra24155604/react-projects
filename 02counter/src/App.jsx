import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  // let counter = 0
  let [counter, setCounter] = useState(0)


  const addValue = () =>{
    setCounter(++counter)
    console.log(counter);  
  }
  
  const removeValue = () =>{
    setCounter(--counter)
    console.log(counter);  
  }
  
  return (
    <>
    <h1>chai aur code</h1>
    <h2>counter value: {counter}</h2>
    <button
    onClick={addValue}
    >Add Value</button>
    <br />
    <button
    onClick={removeValue}>Remove Value</button>
    <p>footer {counter}</p>
    </>
  )
}

export default App
