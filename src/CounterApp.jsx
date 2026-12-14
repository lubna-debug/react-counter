import { useState } from 'react'
import './CounterApp.css'

const CounterApp = () => {
  const [count, setCount] = useState(0)
  return (
    <>
   <div className='counter-container'>
 <h1>Counter</h1>
      <h3>Simple number counter</h3>
      <p>{count}</p>
      <div className='counter-actions'>
        <button onClick={() => setCount(count + 1)}>Increment </button>
        <button onClick={() => setCount(count - 1)}>Decrement </button>
      </div>
      <button onClick={() => setCount(0)}>Reset</button>

      <h3>Made With React</h3>

   </div>
     
    </>
  )
}

export default CounterApp
