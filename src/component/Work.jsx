
import "./style/section.css"

import { motion } from "motion/react";

const Work = () => {
    const whatIDo = [
  {
    title: "Website Design",
    description:
      "I design clean, modern interfaces that clearly communicate your message and make it easy for users to take action.",
    icon: "fa-solid fa-compass-drafting", 
  },
  {
    title: "Frontend Development",
    description:
      "I build fast, responsive websites using modern frontend tools, with smooth animations and strong performance.",
    icon: "fa-brands fa-js",
  },
  {
    title: "Full-Stack Web Apps",
    description:
      "I develop scalable web applications with real functionality, from authentication to dashboards and APIs.",
    icon: "fa-brands fa-node-js",
  },
  {
    title: "Website Redesign",
    description:
      "I transform confusing or outdated websites into clear, professional experiences that build trust and convert visitors.",
    icon: "fa-solid fa-gear",
  },
];

  return (
    <div className="container work-wrapper" id="service">
        <h4>My Quality services</h4>
      <div className="work-container">
        {whatIDo.map((item, i) => (
            <motion.div className="work" key={i} initial={{opacity: 0}} whileInView={{opacity: 1}} transition={{duration: 0.4, delay: 0.2}}>
                <div className="icon">
                    <i className={item.icon}></i>
                </div>
                <div className="title">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                </div>
            </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Work
