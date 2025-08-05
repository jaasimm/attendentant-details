import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <center>
      <div className="row mt-5">
        <div className="col">
          <h1>
            Attendent Details
          </h1>
          <input className='pt-2' type="text" placeholder='name'/><br />
    <input type="text"  placeholder='email'/><br />
    <input type="number"  placeholder='phone no' /><br /><br />
    <button>submit</button>
        </div>

      </div>
    </center>
   
    </>
  )
}

export default App
