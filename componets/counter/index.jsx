import './index.css'
import {useState} from 'react'

const Counter = () => {
  const [count, setCount] = useState(1)
  const onIncre = () => {
    setCount(prev => prev + 1)
  }
  const onDecre = () => {
    const val = 0
    setCount(prev => (prev > 0 ? prev - 1 : val))
  }
  return (
    <div className="container">
      <h1 className="head">Counter</h1>
      <p className="count"> {count} </p>
      <div>
        <button className="button" onClick={onIncre}>
          Increase
        </button>
        <button onClick={onDecre} className="button">
          Decrease
        </button>
      </div>
    </div>
  )
}
export default Counter
