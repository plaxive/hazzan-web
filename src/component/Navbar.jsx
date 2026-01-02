
import { motion } from "motion/react"
import "./style/section.css"
import { useState } from "react"

const Navbar = () => {

  const [open, setOpen] = useState(false)
  
  return (
    <div className="nav-wrapper">
      
      <div className="nav-container container">
        <nav>
        <div className="logo">
            <motion.h2 initial={{ opacity: 0}} animate={{ opacity: 1}}  transition={{ type: "spring", duration: 0.8 }}
 className="box">Hazzan</motion.h2>
        </div>
        <div className="open-icon" onClick={() => setOpen(!open)}>
          <i className="bi bi-list"></i>
        </div>
        <div className={`mobile ${open ? "open" : ""}`}>
        <div className="nav-list">
          <div className="close" onClick={() => setOpen(!open)}>
            <i className="bi bi-x"></i>
          </div>
          <ul>
            <li><a href="#service" onClick={() => setOpen(!open)}>services</a></li>
            <li><a href="#about" onClick={() => setOpen(!open)}>About</a></li>
            <li><a href="#projects" onClick={() => setOpen(!open)}>Projects</a></li>
            <li><a href="#contact" onClick={() => setOpen(!open)}>contact</a></li>
          </ul>
        </div>
        <div className="contact-mobile">
          <div className="btn">
            <button>Let's Talk</button>
          </div>
        </div>
        </div>
        <div className="contact-desktop">
          <div className="btn">
            <button>Contact</button>
          </div>
        </div>
        </nav>
      </div>
    </div>
  )
}

export default Navbar
