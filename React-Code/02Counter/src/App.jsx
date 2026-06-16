import { useState } from 'react'
import './App.css'

function App() {
  

  let initialValue = 15;

  //     Variable ,  Method
  const [counter , setCounter] = useState(initialValue);

  const addValue = () => {
    // counter = counter + 1;
    // console.log(counter);   // this does not update counter value in UI

    setCounter(counter + 1);
  }

  const removeValue = () => {

    setCounter(counter - 1);
  }

  //! Common Interview Question :
  // const addValue = () => {
  //   setCounter(counter + 1);
  //   setCounter(counter + 1);
  //   setCounter(counter + 1);
  //   setCounter(counter + 1);
  // }


  //! Common Interview Question
  // const addValue = () => {
  //   setCounter((prevCounter) => prevCounter + 1)
  //   setCounter((prevCounter) => prevCounter + 1)
  //   setCounter((prevCounter) => prevCounter + 1)
  //   setCounter((prevCounter) => prevCounter + 1)
  // }

  // here we use the concept of state , which is constantly getting monitored 
  // and when there is change in state , it rerenders the UI on the web 

  return (
    <>
      <h1>React Course with hitesh : {counter} </h1>
      <h2>Counter Value : {counter}</h2>
      <br />
      <button onClick={addValue}>Add Value</button> {" "}
      <br />
      <button onClick={removeValue}>Remove Value</button> <br /> 
      <p>footer : {counter}</p>
    </>
  )
}

export default App
