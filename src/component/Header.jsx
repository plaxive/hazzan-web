
import Typewriter from "typewriter-effect"
import { motion } from "motion/react"

const Header = () => {
  return (
    <div className="container">
      <div className="header-container">
        <header>
            <div className="type">
                <motion.p initial={{opacity: 0}} whileInView={{opacity: 1}} transition={{duration: 0.4, delay: 0.2}}>FRONTHEND DEVELOPER</motion.p>
            </div>
            <div className="title">
                <h1>
                <Typewriter options={{
                    strings: ["I am a web developer", "React developer", "my name is Hazzan"],
                    autoStart: true,
                    loop: true,
                    cursor: "|"
                }}/> </h1>
                <motion.p initial={{opacity: 0}} whileInView={{opacity: 1}} transition={{duration: 0.4, delay: 0.2}}>Frontend Developer focused on conversion, performance, and clean user experience. I help businesses communicate clearly through clean, conversion-focused web design. I design and build high-performing websites for growing businesses.</motion.p>
            </div>
            <motion.div className="btn" initial={{opacity: 0}} whileInView={{opacity: 1}} transition={{duration: 0.4, delay: 0.2}}>
                <motion.button initial={{scale: 0.9}} whileHover={{scale: 1}}>See my work <i className="bi bi-arrow-right"></i></motion.button>
                <button>contact me</button>
            </motion.div>
        </header>
      </div>
    </div>
  )
}

export default Header
