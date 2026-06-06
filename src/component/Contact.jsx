import React from "react";
import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";


function Contact() {
  return (
    <footer className="footer" id="contact">
      <h2>Contact Me</h2>

      <div className="contact-icons">
        <a href="mailto:indraparamasivan2006@gmail.com" className="icon email">
          <FaEnvelope />
        </a>

        <a
          href="https://linkedin.com/in/indra-banumathi25"
          target="_blank"
          rel="noreferrer"
          className="icon linkedin"
        >
          <FaLinkedin />
        </a>

        <a
          href="https://github.com/indrabanu25"
          target="_blank"
          rel="noreferrer"
          className="icon github"
        >
          <FaGithub />
        </a>
      </div>
    </footer>
  );
}

export default Contact;