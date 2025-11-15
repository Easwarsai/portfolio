import React from "react";
import styles from "./Home.module.css";
export const Home = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}><br></br><br></br><br></br><br></br><br></br>
        <h1 className={styles.title}>Hi, I'm Esarapu Easwar Sai Venkata Vara Prasad</h1>
        <p className={styles.description}>
          Computer Science Engineer 
          Aspirant & Artificial Intelligence Automation Enthusiast
        </p>
        <p className={styles.type}>
            CSE Honours Student | Architecting AI-powered automation to streamline processes and spark innovation
        </p>
        <a
          href="https://drive.google.com/file/d/1aD4lGsdKxwTFaCYZxVzGrzw7wtI1olpe/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.contactBtn}
        >
          Resume Overview
        </a>
      </div>

      <div className={styles.heroWrap}>
        <img
          src="/assets/home/photos.png"
          alt="profile"
          className={styles.heroImg}
        />
      </div>

      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};