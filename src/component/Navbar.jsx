import React from "react";
import { FaLinkedin } from "react-icons/fa";

function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-left">


                <a href="https://www.linkedin.com/in/YOUR-LINKEDIN" target="_blank" rel="noreferrer">
                    <FaLinkedin size={25} color="white" />
                </a>
            </div>


            <div className="navbar-right">
                <a href="home">Home</a>
                <a href="#about">About</a>
                <a href="#skills">Skills</a>
                <a href="#projects">Projects</a>
                <a href="#contact">Contact</a>
            </div>
        </nav>
    );
}

export default Navbar;
