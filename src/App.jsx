import { useState } from "react"
import './App.css'

function App() {
  const [color, setColor] = useState("olive")

  return (

    <div className="w-full h-screen duration-200"
      style={{ backgroundColor: color }}>

      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x- px-2">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-2 py-2 rounded-3xl">
          <button 
          onClick={() => setColor("red")}
          className="cursor-pointer outline-none px-4 py-1 rounded-full text-white shadow-lg "
            style={{ backgroundColor: "red" }}>Red</button>

          <button
              onClick={() => setColor("Green")}
            className="cursor-pointer outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{ backgroundColor: "Green" }}>Green</button>

          <button
              onClick={() => setColor("Blue")}
           className="cursor-pointer outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{ backgroundColor: "Blue" }}>Blue</button>

          <button
          onClick={() => setColor("Yellow")}
           className="cursor-pointer outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{ backgroundColor: "Yellow" }}>Yellow</button>

          <button
          onClick={() => setColor("Pink")}
           className="cursor-pointer outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{ backgroundColor: "Pink" }}>Pink</button>

          <button
          onClick={() => setColor("Orange")}
           className="cursor-pointer outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{ backgroundColor: "Orange" }}>Orange</button>

          <button
          onClick={() => setColor("Gray")}
           className="cursor-pointer outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{ backgroundColor: "Gray" }}>Gray</button>
          <button
          onClick={() => setColor("Black")}
           className="cursor-pointer outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{ backgroundColor: "Black" }}>Black</button>


        </div>
      </div>
    </div>

  )
}

export default App
