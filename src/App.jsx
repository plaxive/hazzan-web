import About from "./component/About"
import Header from "./component/Header"
import Navbar from "./component/Navbar"
import { motion } from "motion/react"
import Skill from "./component/Skill"
import Work from "./component/Work"
import Project from "./component/Project"
import Contact from "./component/Contact"


const App = () => {
  return (
    <div>
      <Navbar/>
      <Header/>
      <Work/>
      <About/>
      <Skill/>
      <Project/>
      <Contact/>
      
    </div>
  )
}

export default App
