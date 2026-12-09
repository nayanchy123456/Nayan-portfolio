// About.jsx
import React, { useState } from "react";
import "./About.css";
import { motion, AnimatePresence } from "framer-motion";
import ProfilePic from "../assets/personalPicture.jpeg";
import SocialLinks from "../Components/SocialLinks";
import {
  FaDownload,
  FaAward,
  FaBriefcase,
  FaArrowDown,
  FaAws,
} from "react-icons/fa";

const About = () => {
  const [activeTab, setActiveTab] = useState("bio");

  const handleResumeDownload = () => {
    // Opens resume in a new tab instead of downloading
    const resumeUrl = "/Nayan_FullStack_Developer_Resume.pdf";
    window.open(resumeUrl, "_blank");
  };

  const handleCertificateView = (certificateType) => {
    const files = {
      aws: "/aws_cloud_certificate.pdf",
      nea: "/nea_certificate.pdf",
      Mourisys: "/Nayan_chaudhary_experience_certificate_2026.pdf",
    };
    if (files[certificateType]) {
      window.open(files[certificateType], "_blank");
    }
  };

  const tabContent = {
    bio: (
      <motion.div
        key="bio"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3 }}
      >
        <h2>About Me</h2>
        <p>
          I have completed my Bachelor of Engineering in Information Technology
          (BEIT) and am a registered engineer with the Nepal Engineering Council
          (NEC). As a passionate Backend developer, I specialize in building
          robust, scalable, and efficient applications, with a strong interest
          in software development and emerging technologies.
        </p>

        <h3>My Approach</h3>
        <p className="philosophy">
          I believe in building solutions that prioritize user experience and
          solve real-world problems through clean, maintainable code.
        </p>

        <h3>Personal Interests</h3>
        <ul>
          <li>📚 Books reader and lifelong learner</li>
          <li>🎵 Music lover and football player</li>
          <li>🚀 Always eager to explore new technologies</li>
        </ul>
      </motion.div>
    ),
    skills: (
      <motion.div
        key="skills"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3 }}
      >
        <h2>Technical Skills</h2>
        <p className="skills-intro">
          I specialize in full-stack development with expertise in modern web
          technologies and cloud services.
        </p>

        <div className="tech-overview">
          <div className="tech-category">
            <h4>Frontend Development</h4>
            <p>React JS, Next.js, HTML5, CSS3, JavaScript, TypeScript</p>
          </div>
          <div className="tech-category">
            <h4>Backend Development</h4>
            <p>
              Java, Spring Boot, Node.js, Python, Django, MongoDB, PostgreSQL,
              MySQL
            </p>
          </div>
          <div className="tech-category">
            <h4>Cloud & Tools</h4>
            <p>AWS Cloud Services, Redis, Docker</p>
          </div>
        </div>

        <div className="skills-redirect">
          <FaArrowDown className="arrow-icon" />
          <p>
            View my complete tech stack with detailed proficiency in the Skills
            section below
          </p>
        </div>
      </motion.div>
    ),
    experience: (
      <motion.div
        key="experience"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3 }}
      >
        <h2>Experience & Achievements</h2>

         <div className="experience-item">
          <div className="experience-header">
            <FaBriefcase className="experience-icon" />
            <div>
              <h3>Associate Full Stack Developer</h3>
              <h4>Mourisys Software Pvt.Ltd</h4>
            </div>
          </div>
          <p className="experience-description">
            Worked as an Associate Full Stack Developer, building and
            maintaining web applications across the frontend and backend,
            collaborating with the team to deliver clean, scalable features.
          </p>
        </div>

        <div className="experience-item">
          <div className="experience-header">
            <FaBriefcase className="experience-icon" />
            <div>
              <h3>Full Stack Development Intern</h3>
              <h4>Nepal Electricity Authority</h4>
            </div>
          </div>
          <p className="experience-description">
            Contributed to building a modern, responsive website for Nepal
            Electricity Authority using contemporary web technologies and best
            practices.
          </p>
        </div>

        <div className="certifications">
          <h3>Certifications & Experience Letters</h3>
          <div className="cert-grid">
            <div className="cert-card">
              <FaAws className="cert-icon aws-icon" />
              <h4>AWS Cloud Practitioner</h4>
              <button
                className="view-cert-btn"
                onClick={() => handleCertificateView("aws")}
              >
                <FaAward /> View Certificate
              </button>
            </div>

            <div className="cert-card">
              <FaBriefcase className="cert-icon nea-icon" />
              <h4>NEA Internship Certificate</h4>
              <button
                className="view-cert-btn"
                onClick={() => handleCertificateView("nea")}
              >
                <FaAward /> View Certificate
              </button>
            </div>

            <div className="cert-card">
              <FaBriefcase className="cert-icon job-icon" />
              <h4>Job Experience Certificate</h4>
              <button
                className="view-cert-btn"
                onClick={() => handleCertificateView("Mourisys")}
              >
                <FaAward /> View Certificate
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    ),
  };

  return (
    <section id="about" className="about">
      <motion.div
        className="about-container"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Left: Profile Picture + Social Links + Resume Button */}
        <div className="about-left">
          <div className="about-image">
            <img src={ProfilePic} alt="My Profile" />
          </div>
          <SocialLinks />
          <button className="resume-btn" onClick={handleResumeDownload}>
            <FaDownload /> View Resume
          </button>
        </div>

        {/* Right: Tabbed Content */}
        <div className="about-right">
          <div className="tab-navigation">
            <button
              className={`tab-btn ${activeTab === "bio" ? "active" : ""}`}
              onClick={() => setActiveTab("bio")}
            >
              Bio
            </button>
            <button
              className={`tab-btn ${activeTab === "skills" ? "active" : ""}`}
              onClick={() => setActiveTab("skills")}
            >
              Skills
            </button>
            <button
              className={`tab-btn ${activeTab === "experience" ? "active" : ""}`}
              onClick={() => setActiveTab("experience")}
            >
              Experience
            </button>
          </div>

          <div className="tab-content">
            <AnimatePresence mode="wait">
              {tabContent[activeTab]}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;