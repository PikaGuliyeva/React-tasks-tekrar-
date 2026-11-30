
import React from 'react'
import { useState, useEffect} from 'react'
import './CounterApp.css'

function CounterApp() {
    const[count, setCount] = useState(0);
    useEffect(()=>{
        document.title = "Counter App"
    }, [])


    function artir() {
        setCount(count+1)
    }
    function azalt() {
        setCount(count-1)
    }
    function reset() {
        setCount(0)
    }
  return (
    <div className="container">
        <h2>Counter</h2>
        <h1 className="count">{count}</h1>
        <div className="buttons">
            <button className="increase" onClick={artir}>Artir</button>
            <button className="decrease" onClick={azalt}>Azalt</button>
            <button className="reset" onClick={reset}>Sifirla</button>
        </div>
    </div>

  )
}

export default CounterApp
