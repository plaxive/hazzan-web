
import "./style/section.css"
import { motion } from "motion/react"
import me from "../assets/me.jpg"
const About = () => {
  return (
    <div className="container" id="about">
      <div className="about-container">
        <div className="left">
        <motion.div className="title" initial={{opacity: 0}} whileInView={{opacity: 1}} transition={{duration: 0.4, delay: 0.2}}>
         <p>About me</p>
         <h1>A web developer & Fixing unclear website</h1>
        </motion.div>
        <motion.div className="paragraph" initial={{opacity: 0}} whileInView={{opacity: 1}} transition={{duration: 0.4, delay: 0.2}}>
            <p>I’m a frontend developer who builds fast, clear, and reliable websites for businesses.
I focus on structure, usability, and performance—so visitors understand the message quickly and take action.

I don’t just code interfaces. I think about why each section exists, how users move through a page, and how design supports business goals.</p>
        </motion.div>
        <motion.div className="bottom" initial={{opacity: 0}} whileInView={{opacity: 1}} transition={{duration: 0.4, delay: 0.2}}>
            <div className="text">
               <h2>3+</h2> <p>years coding</p>
            </div>
            <div className="text">
               <h2>Node js</h2> <p>skill in progress</p>
            </div>
        </motion.div>
        </div>
         <motion.div className="img" initial={{opacity: 0}} whileInView={{opacity: 1}} transition={{duration: 0.4, delay: 0.2}}>
                <img src={me} alt="" />
            </motion.div>
            <div className="pro-modal">
               <span>.</span> <p>website Developer</p>
            </div>
      </div>
    </div>
  )
}

export default About
