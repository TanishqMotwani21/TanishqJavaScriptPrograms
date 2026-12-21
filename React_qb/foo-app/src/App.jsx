import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Day from './Day'
import Night from './night'
import Age from './Age'
import Home from './Home'
import Contact from './Contact'
import About from './About'
import { BrowserRouter,Route,Routes,Link } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)
  // let age = Number(prompt("Enter Age "));
  return (
    <>
      {/* <Day/>
      <Night/>
      <Age age={20} name= "Tanishq"/> */}
      <BrowserRouter>
      <Link to={"/home"}>Home</Link>
      <Link to={"/about"}>AboutUs</Link>
      <Link to={"/contact"}>Contact</Link>
      <Routes>
          <Route path="/home" element={<Home/>}></Route>
          <Route path="/about" element={<About/>}></Route>
          <Route path="/contact" element={<Contact/>}></Route>
      </Routes>
      </BrowserRouter>
      {/* <Home/>
      <About/>
      <Contact/> */}

    </>
  );
}

export default App
