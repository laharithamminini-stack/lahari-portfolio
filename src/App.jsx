

import React from "react";
import {
  Mail,
  ArrowRight,
  Code,
  Sparkles
} from "lucide-react";

import heroImage from "./assets/hero.png";
import "./App.css";

function App() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "Python",
    "Node.js",
    "SQL",
    "MongoDB"
  ];

  const projects = [
    {
      icon: "💻",
      title: "OIBSIP",
      description:
        "Internship project work completed as part of the Oasis Infobyte program.",
      tech: "Web Development",
      color: "pink",
      link: "https://github.com/laharithamminini-stack/OIBSIP"
    },
    {
      icon: "🤖",
      title: "AI Customer Support",
      description:
        "An AI-based customer support application.",
      tech: "React • Spring Boot • AI",
      color: "blue",
      link: "https://github.com/laharithamminini-stack/AI-Customer-Support"
    },
    {
      icon: "🚗",
      title: "Ride Sharing",
      description:
        "A ride-sharing application project.",
      tech: "Full Stack Development",
      color: "green",
      link: "https://github.com/laharithamminini-stack/ride-sharing"
    },
    {
      icon: "⏰",
      title: "Digital Clock Python",
      description:
        "A digital clock application built using Python.",
      tech: "Python",
      color: "pink",
      link: "https://github.com/laharithamminini-stack/digital-clock-python"
    }
  ];

  return (
    <div className="portfolio">

      {/* Navbar */}
      <nav className="navbar">
        <a className="logo" href="#home">
          Lahari<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk
        </a>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">

        <div className="hero-content">

          <div className="welcome">
            <Sparkles size={17} />
            WELCOME TO MY PORTFOLIO
          </div>

          <h1>
            Hi, I'm <span>Lahari</span>
            <br />
            Creative Developer
          </h1>

          <p className="hero-description">
            I'm an Electronics and Communication Engineering
            student passionate about Full Stack Development,
            Web Technologies and creating beautiful digital
            experiences.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore My Work <ArrowRight size={18} />
            </a>

            <a href="#contact" className="outline-button">
              Contact Me
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/laharithamminini-stack"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/lahari-thamminini-276645375/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>

            <a href="mailto:laharithamminini@gmail.com">
              <Mail size={20} />
            </a>
          </div>

        </div>

        {/* Hero Image */}
        <div className="hero-art">
          <img
            src={heroImage}
            alt="Creative portfolio illustration"
            className="hero-image"
          />
        </div>

      </section>

      {/* About Section */}
      <section className="section about" id="about">

        <p className="section-subtitle">
          GET TO KNOW ME
        </p>

        <h2>
          About <span>Me</span>
        </h2>

        <p className="about-text">
          I am Lahari, pursuing B.Tech in Electronics and
          Communication Engineering at Ashoka Women's
          Engineers College. I enjoy learning new technologies,
          solving problems and developing practical projects.
        </p>

      </section>

      {/* Skills Section */}
      <section className="section skills" id="skills">

        <p className="section-subtitle">
          MY TECHNICAL EXPERTISE
        </p>

        <h2>
          My <span>Skills</span>
        </h2>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill}>
              <Code size={27} />
              <h3>{skill}</h3>
            </div>
          ))}
        </div>

      </section>

      {/* Projects Section */}
      <section className="section projects" id="projects">

        <p className="section-subtitle">
          WHAT I HAVE BUILT
        </p>

        <h2>
          My <span>Projects</span>
        </h2>

        <div className="projects-grid">
          {projects.map((project) => (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className={`project-card ${project.color}`}
              key={project.title}
            >

              <div className="project-icon">
                {project.icon}
              </div>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <span>{project.tech}</span>

              <p className="project-link">
                View on GitHub →
              </p>

            </a>
          ))}
        </div>

      </section>

      {/* Education Section */}
      <section className="section education" id="education">

        <p className="section-subtitle">
          MY ACADEMIC JOURNEY
        </p>

        <h2>
          My <span>Education</span>
        </h2>

        <div className="education-card">
          <h3>
            B.Tech - Electronics and Communication Engineering
          </h3>

          <p>Ashoka Women's Engineers College</p>

          <span>Expected Graduation: 2028</span>
        </div>

      </section>

      {/* Contact Section */}
      <section className="section contact" id="contact">

        <p className="section-subtitle">
          LET'S CONNECT
        </p>

        <h2>
          Let's Create Something <span>Amazing!</span>
        </h2>

        <p>
          Have an idea or opportunity? I would love to hear
          from you.
        </p>

        <a
          href="mailto:laharithamminini@gmail.com"
          className="primary-button"
        >
          <Mail size={19} />
          Contact Me
        </a>

      </section>

      {/* Footer */}
      <footer className="footer">
        <h3>
          Lahari<span>.</span>
        </h3>

        <p>Designed and developed with ❤️ by Lahari</p>

        <p>© 2026 All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;
