import { useCallback, useEffect, useState, useRef } from 'react'

function App() {
//  firstly we need a function to track the length value of how long the password shud be .so we use the useState 
const [length, setLength] = useState(8)
// now there is second prblm if user wants a number or not in the password
const [numberAllowed, setNumberAllowed] = useState(false)
const [charAllowed, setCharAllowed] = useState(false)   // for character requirement
//now password shud also be refreshed or changed everytime when we want some other password 
const [password, setPassword] = useState("")

//use ref hook
const passRef = useRef(null)

const passwordGenerator= useCallback(()=>{
  let pass=""
  let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
  if(numberAllowed) str += "0123456789"
  if(charAllowed) str+="!@#$%^&*()_-+=></?"

  for (let i = 0; i < length; i++) {
    let char = Math.floor(Math.random() * str.length)   
    pass = pass + str.charAt(char)
  }
  setPassword(pass)
},([length, numberAllowed, charAllowed , setPassword]) )

useEffect(()=>{
  passwordGenerator()
},[passwordGenerator]   //whenever passwordGenerator is changed due to any of its dependency being changed thsi useEffect will call it and render its changes on the ui
)

const copyPasswordToClipboard = useCallback(() => {
  passRef.current?.select()
  passRef.current?.setSelectionRange(0,length)
  window.navigator.clipboard.writeText(password)
}, [password])

  return (
    <>
    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 text-orange-500 bg-gray-700">
      <h1 className='text-white text-center my-3'>Password Generator</h1>
    <div className="flex mx-auto shadow rounded-lg overflow-hidden mb-4">
      <input type="text" className='outline-none w-full py-1 px-3' value={password} placeholder='password' readOnly ref={passRef} />
      <button  onClick={copyPasswordToClipboard} className="bg-blue-700 outline-none text-white px-3 shrink-0 py-0.5 hover:bg-blue-800">copy</button>
    </div>
    <div className="flex text-sm gap-x-2">
    <div className="flex items-center gap-x-1">
    <input type="range" min={6} max={100} value={length} className='cursor-pointer' 
    onChange={(e) => {setLength(e.target.value)}}
    />
    <label>Length: {length}</label>
    </div>
    <div className="flex items-center gap-x-1">
      <input type="checkbox" 
      defaultChecked={numberAllowed} 
      id="numberInput" 
      onChange={()=>{
        setNumberAllowed((prev)=>!prev)  //previous value reversed on change
        }} />
        <label htmlFor='numberInput'>Numbers</label>
      <input type="checkbox" 
      defaultChecked={charAllowed} 
      id="charInput" 
      onChange={()=>{
        setCharAllowed((prev)=>!prev)  //previous value reversed on change
        }} />
        <label htmlFor='charInput'>characters</label>
    </div>
  </div>
</div>
    </>
  )
}

export default App
