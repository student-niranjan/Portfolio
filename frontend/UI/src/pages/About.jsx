import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-container">
      <div className="about-header">
     <marquee behavior="" direction=""><h1 style={{ color: "lightblue",margin:"20px"}}>Niranjan Tharu</h1></marquee>  
        <h2>About Me</h2>
        <p className="tagline">Passionate MERN Stack Developer | DevOps Enthusiast | AI Explorer</p>
      </div>

      {/* Academic Qualifications */}
      <section className="about-section">
        <h2>🎓 Academic Qualifications</h2>
        <ul>
            <li><strong>Diploma in computer Engineering-</strong>Nepalgunj Technical college (year of Completion:2021)</li>
          <li><strong>Bachelor of Technology (B.Tech)</strong> in Computer Science and Engineering — RajaRambabu Institute of Technology  (Currently Pursuing B.Tech Degree: 2026)</li>
          <li>Completed courses on <strong>Devops</strong>, <strong>Web Development</strong>, and <strong>Cloud Computing</strong>.</li>
        </ul>
      </section>

      {/* Skills */}
      <section className="about-section">
        <h2>💻 Technical Skills</h2>
        <div className="skills-grid">
          <span>MongoDB</span>
          <span>Express.js</span>
          <span>React.js</span>
          <span>Node.js</span>
          <span>Docker</span>
          <span>Kubernetes</span>
          <span>CI/CD</span>
          <span>GitHub Actions</span>
          <span>REST APIs</span>
          <span>OpenAI APIs</span>
          <span>JavaScript (ES6+)</span>
          <span>Python (Basics)</span>
        </div>
      </section>

      {/* Projects */}
      <section className="about-section">
        <h2>🚀 Projects</h2>
        <div className="projects">
          <div className="project-card">
            <h3>AI-Powered Chat App</h3>
            <p>A real-time chatbot using MERN stack integrated with OpenAI API and WebSockets for dynamic conversation.</p>
          </div>
          <div className="project-card">
            <h3>DevOps CI/CD Pipeline</h3>
            <p>Implemented automated deployment using Docker, Jenkins, and Kubernetes for a microservices-based application.</p>
          </div>
          <div className="project-card">
            <h3>Portfolio Website</h3>
            <p>Built this personal portfolio using React, with smooth animations and responsive design.</p>
          </div>
        </div>
      </section>

      {/* Hobbies */}
      <section className="about-section">
        <h2>🎨 Hobbies & Interests</h2>
        <ul>
          <li>Exploring new AI technologies and tools</li>
          <li>Designing creative UI/UX experiences</li>
          <li>Watching tech talks and coding tutorials</li>
          <li>Traveling and photography</li>
          <li>Playing strategy video games</li>
        </ul>
      </section>

      {/* Footer Quote */}
      <div className="about-footer">
        <p>“Code is not just logic — it’s creativity, expression, and endless learning.” 💡</p>
      </div>
    </div>
  );
};

export default About;
