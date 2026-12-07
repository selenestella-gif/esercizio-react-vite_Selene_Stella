import { useState } from 'react'
function Counter() {
    const [counter, setCounter] = useState(0)
    const incrementByOne = () => {
        setCounter((prev) => prev + 1)
    }

    const decrementByOne = () => {
        setCounter((prev) => prev - 1)
    }

    return (
        <div>
            <h1>Counter: {counter}</h1>
            <button id="increment" onClick={incrementByOne}>+</button>
            <button id="decrement" onClick={decrementByOne}>-</button>
        </div>
    )
}

export default Counter
