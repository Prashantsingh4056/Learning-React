import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'


const reactElement = {
    type: 'a',
    props: {
        href: "https://google.com",
        target: "_blank"
    },
    children: "Click me to visit google"
}

function MyApp(){
   return (
    <div>
      <h1>Custom React App</h1>
    </div>
   )
}

const AnotherElement = (
    <a href="http://google.com" target='_blank'>Visit Google</a>
)


// this is how react actually break it down  
// this is what react expects 
const areactElement = React.createElement(
    'a',
    {href: 'https://google.com' , target: "_blank"},  
    "click to visit google",
    username
)

createRoot(document.getElementById('root')).render(

    // <MyApp/>

    // <AnotherElement/>   ❌

      // AnotherElement    // ✅ works

      // reactElement  //  ❌ This doesn't work

    // areactElement  // this works 

    <App/>
)
