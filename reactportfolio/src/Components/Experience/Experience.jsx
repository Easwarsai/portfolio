// Experience.jsx
import React from "react";
import styles from "./Experience.module.css";
import { FaBriefcase } from "react-icons/fa";

const Experience = () => {
  return (
    <section className={styles.experienceSection}>
      <h2 className={styles.icon}><FaBriefcase className={styles.icon} /></h2>
      <h1 className={styles.title}>Work Experience</h1>
      <p className={styles.subtitle}>My professional journey and key accomplishments.</p>

      <div className={styles.timeline}>
        {/* AWS Data Engineering */}
        <div className={styles.timelineItem}>
          <div className={styles.badgeWrapper}>
            <img
              src="/assets/experience/aws.png"
              alt="AICTE AWS Logo"
              className={styles.badge}
            />
            <div className={styles.line}></div>
          </div>

          <div className={styles.contentBox}>
            <h3 className={styles.role}>Data Engineering Virtual Intern</h3>
            <p className={styles.company}><strong>AICTE | AWS Academy</strong></p>
            <p className={styles.description}>
              Successfully completed a 10-week virtual internship in data engineering and cloud-based pipeline development.
               Developed and maintained scalable data pipelines leveraging AWS services including S3, Redshift, Glue, and Lambda.
               Designed and executed data integration and transformation (ETL) workflows for diverse datasets.
               Worked with relational (SQL) and non-relational (NoSQL) databases to enable efficient data storage and retrieval.
            </p>
            <span className={styles.duration}>OCT 2024 – DEC 2024</span>
          </div>
        </div>

        {/* Google AI/ML */}
        <div className={styles.timelineItem}>
          <div className={styles.badgeWrapper}>
            <img
              src="/assets/experience/google.png"
              alt="Google Eduskills Logo"
              className={styles.badge}
            />
            <div className={styles.line}></div>
          </div>

          <div className={styles.contentBox}>
            <h3 className={styles.role}>AI-ML Virtual Intern</h3>
            <p className={styles.company}><strong>Eduskills | Google for Developers | India Edu Program</strong></p>
            <p className={styles.description}>
              Successfully finished a 10-week virtual internship in Machine Learning and Artificial Intelligence.
              Developed image recognition and search models using deep learning techniques.
              Implemented solutions with TensorFlow, covering model training, evaluation, and deployment.
               Focused on computer vision tasks and improving model accuracy through optimization strategies.
            </p>
            <span className={styles.duration}>JAN 2025 – MAR 2025</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
