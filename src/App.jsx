// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <h1>React project</h1>
//     </>
//   )
// }

// export default App

// import Home from './components/Home'
// import About from './components/About'

// export default function App() {
//     return (
//         <>
//          <h1>Hello RK </h1>
//          {/* <Home/>*/}
//          {/* <About/>*/}

         
//          {isLogin ? <Home/> : <About/>}
//         </>
//     )
// }


// import Home from './components/Home'
// import About from'./components/About'

// export default function App() {
//      return {
//         <>
//             <Home name="sam"  age="21" />

//         </>
//      }
// }

import Navbar from './components/Navbar'
import './App.css'

export default function App() {
    return (
        <>
        <Navbar/>

        </>
    )
}