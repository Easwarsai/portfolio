import React from "react";
import styles from "./About.module.css";
import { FaUser } from "react-icons/fa";
export const About = () => {
  return (
    <section className={styles.container}>
      <h2 className={styles.icon}><FaUser className={styles.icon} /></h2>
      <h1 className={styles.title}>About Me</h1>
      <p className={styles.subtitle}>Exploring my path in technology, innovation, and creativity.</p>
      <div className={styles.aboutContent}>
        <div className={styles.bioBox}>
          <p>
            Hi, I'm Esarapu Easwar Sai Venkata Vara Prasad, a dedicated Computer Science Engineering student with a strong interest in Artificial Intelligence, Machine Learning, and Full-Stack Development. I am passionate about creating intelligent, efficient, and scalable solutions that bridge the gap between technology and real-world challenges.My focus is on writing clean, maintainable, and performance-driven code, while also designing systems that are intuitive and user-friendly.          </p>
        </div>

        <div className={styles.strengthBox}>
          <h3>Core Strengths:</h3><br></br>
          <ul>
            <li>✅ Solid understanding of clean architecture, responsive design, and user-centered experiences.</li>
            <li>✅ Experienced in writing scalable, maintainable, and high-performance code.</li>
            <li>✅ Proficient in end-to-end development, spanning frontend, backend, and intelligent systems.</li>
          </ul>
        </div>
        <div className={styles.bottomBox}>
          <p>
            Great software is created at the intersection of user needs, technical skill, and thoughtful design.
            My focus is on developing systems that are intuitive, efficient, and performance-driven, while maintaining
            clean architecture and scalability.With a strong foundation in AI, intelligent systems, and full-stack development, 
            I approach every project as an opportunity to combine creativity with technical expertise. I enjoy working in collaborative
           environments, constantly learning, and leveraging emerging technologies to build smarter, more adaptive digital experiences.
          </p>
        </div>
      </div>
    </section>
  );
};
