
import React from "react";
import "./Skills.css";

import {
  FaReact,
  FaJava,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaDatabase,
  FaAws,
  FaGitAlt,
  FaGithub,
  FaCode,
  FaNodeJs,
  FaPython,
} from "react-icons/fa";

import {
  SiSpring,
  SiVercel,
  SiNetlify,
  SiPostman,
  SiNextdotjs,
  SiDocker,
  SiRedis,
  SiPostgresql,
  SiMongodb,
} from "react-icons/si";

const Skills = () => {
  const techStack = [
    { icon: <FaJava />, name: "Java", color: "#f89820" },
    { icon: <SiSpring />, name: "Spring Boot", color: "#6DB33F" },
    { icon: <SiNextdotjs />, name: "Next.js", color: "#FFFFFF" },
    { icon: <FaReact />, name: "React", color: "#61DAFB" },
    { icon: <FaNodeJs />, name: "Node.js", color: "#339933" },
    { icon: <FaPython />, name: "Python", color: "#3776AB" },
    { icon: <FaJs />, name: "JavaScript", color: "#F7DF1E" },
    { icon: <FaHtml5 />, name: "HTML5", color: "#E34F26" },
    { icon: <FaCss3Alt />, name: "CSS3", color: "#1572B6" },
  ];

  const databases = [
    { icon: <SiPostgresql />, name: "PostgreSQL", color: "#4169E1" },
    { icon: <FaDatabase />, name: "MySQL", color: "#4479A1" },
    { icon: <SiMongodb />, name: "MongoDB", color: "#47A248" },
    { icon: <SiRedis />, name: "Redis", color: "#DC382D" },
  ];

  const tools = [
    { icon: <FaGitAlt />, name: "Git", color: "#F05032" },
    { icon: <FaGithub />, name: "GitHub", color: "#FFFFFF" },
    { icon: <FaCode />, name: "VS Code", color: "#007ACC" },
    { icon: <SiPostman />, name: "Postman", color: "#FF6C37" },
    { icon: <SiDocker />, name: "Docker", color: "#2496ED" },
  ];

  const cloudDeployment = [
    { icon: <FaAws />, name: "AWS", color: "#FF9900" },
    { icon: <SiVercel />, name: "Vercel", color: "#FFFFFF" },
    { icon: <SiNetlify />, name: "Netlify", color: "#00C7B7" },
  ];

  const renderSkills = (items) =>
    items.map((skill) => (
      <div className="skill-item" key={skill.name}>
        <div className="skill-icon" style={{ color: skill.color }}>
          {skill.icon}
        </div>
        <span className="skill-label">{skill.name}</span>
      </div>
    ));

  const categories = [
    { title: "Programming & Frameworks", items: techStack },
    { title: "Databases & Caching", items: databases },
    { title: "Tools & DevOps", items: tools },
    { title: "Cloud & Deployment", items: cloudDeployment },
  ];

  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        <h2 className="section-title">Skills & Technologies</h2>

        <p className="skills-description">
          A comprehensive toolkit of modern programming languages,
          frameworks, databases, and development tools that I leverage
          to build robust, scalable, and efficient applications.
        </p>

        <div className="skills-grid-wrapper">
          {categories.map((category) => (
            <div className="skill-category" key={category.title}>
              <div className="category-header">
                <h3 className="category-title">{category.title}</h3>
                <div className="title-underline"></div>
              </div>

              <div className="skills-cards">
                {renderSkills(category.items)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
