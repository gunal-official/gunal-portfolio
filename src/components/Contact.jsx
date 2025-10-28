import React from "react";
import "../styles/Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="contact-intro">
          Interested in collaborating, have a question, or just want to say hello? 
          Feel free to reach out!
        </p>
        <div className="contact-grid">
          <div className="contact-card">
            <div className="contact-icon">📧</div>
            <h3>Email</h3>
            <a href="mailto:gunalsoftware@gmail.com">gunalsoftware@gmail.com</a>
          </div>
          <div className="contact-card">
            <div className="contact-icon">💼</div>
            <h3>LinkedIn</h3>
            <a href="https://www.linkedin.com/in/gunal-d/" target="_blank" rel="noreferrer">
              linkedin.com/in/gunal-d
            </a>
          </div>
          <div className="contact-card">
            <div className="contact-icon">💻</div>
            <h3>GitHub</h3>
            <a href="https://github.com/gunal-official" target="_blank" rel="noreferrer">
              github.com/gunal-official
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
