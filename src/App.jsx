import { useState } from "react"


function App() {
  const [color, setColor] = useState("#D3FCCC")
  return (
    <div className="w-full h-screen duration-200 flex justify-center" style={{ backgroundColor: color }}>
      <div className="fixed flex flex-wrap gap-3.5 justify-center items-center bottom-12 h-12 w-auto px-2.5 py-1.5 bg-orange-50 rounded-xl" >
        <button onClick={()=>setColor("red")} className="outline-none cursor-pointer bg-red-500 text-white px-4 py-1 h-auto rounded-full flex justify-center items-center">Red</button>
        <button onClick={()=>setColor("green")} className=" cursor-pointer bg-green-700 text-white px-4 py-1 h-auto rounded-full flex justify-center items-center">Green</button>
        <button onClick={()=>setColor("blue")} className=" cursor-pointer bg-blue-700 text-white px-4 py-1 h-auto rounded-full flex justify-center items-center">Blue</button>
        <button onClick={()=>setColor("gray")} className=" cursor-pointer bg-gray-500 text-white px-4 py-1 h-auto rounded-full flex justify-center items-center">Gray</button>
        <button onClick={()=>setColor("yellow")} className=" cursor-pointer bg-yellow-300 px-4 py-1 h-auto rounded-full flex justify-center items-center">Yellow</button>
        <button onClick={()=>setColor("pink")} className=" cursor-pointer bg-pink-300 px-4 py-1 h-auto rounded-full flex justify-center items-center">Pink</button>
        <button onClick={()=>setColor("purple")} className=" cursor-pointer bg-purple-900 text-white px-4 py-1 h-auto rounded-full flex justify-center items-center">Purple</button>
        <button onClick={()=>setColor("white")} className=" cursor-pointer bg-white text-black px-4 py-1 h-auto rounded-full flex justify-center items-center">White</button>
        <button onClick={()=>setColor("black")} className=" cursor-pointer bg-black text-white px-4 py-1 h-auto rounded-full flex justify-center items-center">Black</button>
      </div>
    </div>
  )
}

export default App
