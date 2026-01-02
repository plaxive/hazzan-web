import "./style/section.css";
import { motion } from "motion/react";
import project0 from "../assets/project3.png";
import project1 from "../assets/project2.jpg";
import project4 from "../assets/project1.png";

const Project = () => {
  const projects = [
    {
      title: "Travel Agency Website Redesign",
      img: project0,
      category: "Website Redesign",
      description:
        "Redesigned a cluttered travel agency website into a clear, modern experience that highlights destinations and improves readability.",
      tech: ["React", "CSS", "GSAP"],
      link: "https://clover-umber-phi.vercel.app/"
    },
    {
      title: "SaaS Landing Page",
      img: project1,
      category: "Landing Page",
      description:
        "Designed and built a high-converting SaaS landing page focused on clarity, speed, and user flow.",
      tech: ["React", "Tailwind", "Framer"],
      link: "https://clover-umber-phi.vercel.app/"
    },
    {
      title: "Admin Dashboard Web App",
      img: project4,
      category: "Full-Stack App",
      description:
        "Built a responsive admin dashboard with authentication and scalable architecture.",
      tech: ["React", "Node.js", "MongoDB"],
      link: "https://clover-umber-phi.vercel.app/"
    },
  ];

  return (
    <div className="project-wrapper container" id="projects">
      <h4> my best project </h4>
        <div className="project-container">
      {projects.map((project, index) => (
        <motion.div className="project" key={index} initial={{opacity: 0}} whileInView={{opacity: 1}} transition={{duration: 0.4, delay: 0.2}}>
          <div className="img-container">
            <img src={project.img} alt={project.title} />
          </div>
          <div className="code">
            {project.tech.map((tech, i) => (
              <span className="tech-badge" key={i}>
                {tech}
              </span>
            ))}
          </div>
          <div className="text">
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="btn">
              <p><a className="project-link" href={project.link} target="_blank" rel="noopener noreferrer">View project</a> <i className="bi bi-arrow-right"></i></p>
            </div>
          </div>
        </motion.div>
      ))}
       </div>
    </div>
  );
};

export default Project;
