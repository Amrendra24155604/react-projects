import {useState} from "react"

function App() {
  const [color, setColor] = useState("white")

  // setColor(() => {color})
  return (
    <>
      <div className="w-full h-screen duration-200"   
      // works as a body
      style={{backgroundColor: color}}>

        <div className="flex fixed flez-wrap bottom-12 justify-center w-full items-center px-2">   
          {/* //worls as a holder for the div which will contain all the colors */}
          <div className="flex flex-wrap justify-center gap-3 shadow-xl bg-white px-3 py-2 rounded-3xl">
            <button 
            onClick={() => setColor("red")}
            className="outline-none px-4 text-white shadow-lg rounded-3xl bg-red-700"
            >Red</button>
            <button 
            onClick={() => setColor("yellow")}
            className="outline-none px-4 text-white shadow-lg rounded-3xl bg-yellow-400"
            >Yellow</button>
            <button 
            onClick={() => setColor("orange")}
            className="outline-none px-4 text-white shadow-lg rounded-3xl bg-yellow-700"
            >Orange</button>
             <button 
            onClick={() => setColor("Blue")}
            className="outline-none px-4 text-white shadow-lg rounded-3xl bg-blue-700"
            >Blue</button>
             <button 
            onClick={() => setColor("Pink")}
            className="outline-none px-4 text-white shadow-lg rounded-3xl bg-pink-600"
            >Pink</button>
             <button 
            onClick={() => setColor("Green")}
            className="outline-none px-4 text-white shadow-lg rounded-3xl bg-green-700"
            >Green</button>
            <button 
            onClick={() => setColor("Purple")}
            className="outline-none px-4 text-white shadow-lg rounded-3xl bg-violet-700"
            >Purple</button>
            <button 
            onClick={() => setColor("#D3D3D3")}
            className="outline-none px-4 text-white shadow-lg rounded-3xl bg-slate-500"
            >Lavendar</button>
            <button 
            onClick={() => setColor("olive")}
            className="outline-none px-4 text-white shadow-lg rounded-3xl bg-green-900"
            >Olive</button>
            <button 
            onClick={() => setColor("white")}
            className="outline-none px-4 text-black shadow-lg rounded-3xl bg-white"
            >White</button>
            <button 
            onClick={() => setColor("black")}
            className="outline-none px-4 text-white shadow-lg rounded-3xl bg-black"
            >Black</button>
            <button 
            onClick={() => setColor("Grey")}
            className="outline-none px-4 text-white shadow-lg rounded-3xl bg-slate-700"
            >Grey</button>
           
          </div>
        </div>
      </div>
    </>
  )
}

export default App
