import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/card.jsx'

let myObj = {
  username: "hitesh",
  age:21
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   <Card username="Ankush" btnText="login"/>
   <Card username='Prince' btnText="done"/>
    </>
  )
}

export default App
