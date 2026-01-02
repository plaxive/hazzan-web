
import { motion } from "motion/react";
import "./style/section.css";

const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      <h4>Contact Me</h4>

      <div className="contact-container">
        <div className="contact-info">
          <motion.div className="info-card" initial={{opacity: 0}} whileInView={{opacity: 1}} transition={{duration: 0.4, delay: 0.2}}>
            <div className="icon-circle blue">
              <i className="bi bi-envelope"></i>
            </div>
            <div className="info-text">
              <h4>Email</h4>
              <p>hazzan.web@gmail.com</p>
            </div>
          </motion.div>

          <div className="info-card">
            <div className="icon-circle blue">
              <i className="bi bi-phone"></i>
            </div>
            <div className="info-text">
              <h4>Phone</h4>
              <p>+234 913 775 0726</p>
            </div>
          </div>

          <div className="info-card">
            <div className="icon-circle blue">
               <i class="bi bi-geo-alt-fill"></i>
            </div>
            <div className="info-text">
              <h4>Location</h4>
              <p>Rivers state, Nigeria</p>
            </div>
          </div>
        </div>

        <motion.form className="contact-form" initial={{opacity: 0}} whileInView={{opacity: 1}} transition={{duration: 0.4, delay: 0.2}}>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
