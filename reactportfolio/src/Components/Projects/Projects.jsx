import React, { useState } from "react";
import styles from "./Projects.module.css";
import { FaProjectDiagram } from "react-icons/fa";

const stats = [
  { label: "Projects", value: 5 },
  { label: "Technologies", value: 20 },
  { label: "Featured", value: 2 },
  { label: "Categories", value: 2 },
];

const categories = ["All", "Full Stack", "AI/ML"];

const projectsData = [
 
  {
    title: "Academic Student Course Registration System",
    category: "Full Stack",
    description:
      "Academic Course Registration System for streamlined enrollment, prerequisite checks, and centralized course management.",
    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MySql",
      "Tailwind CSS",
      "Render",
    ],
    image: "/assets/projects/project2.jfif",
    liveDemo: "#",
    code: "#",
    status: "Featured",
  },
  
 
 
];

const Projects = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = projectsData.filter((project) => {
    const matchesCategory =
      activeCategory === "All" || project.category === activeCategory;
    const matchesSearch = project.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className={styles.projectsSection}>
      <h2 className={styles.icon}>
        <FaProjectDiagram />
      </h2>
      <h1 className={styles.heading}>Featured Projects</h1>
      <p className={styles.subheading}>
        Explore my latest work and creative solutions. Each project represents a
        unique challenge and innovative approach to modern development.
      </p>

      {/* Stats */}
      <div className={styles.stats}>
        {stats.map((stat, i) => (
          <div key={i} className={styles.statCard}>
            <h2>{stat.value}</h2>
            <p>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search projects..."
        className={styles.search}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Categories */}
      <div className={styles.categories}>
        {categories.map((cat) => (
          <button
            key={cat}
            className={`${styles.categoryBtn} ${
              activeCategory === cat ? styles.active : ""
            }`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Project Cards */}
      <div className={styles.projectGrid}>
        {filteredProjects.map((project, i) => (
          <div key={i} className={styles.projectCard}>
            <div className={styles.imageWrapper}>
              <img src={project.image} alt={project.title} />
              <span
                className={`${styles.badge} ${
                  project.status === "Featured"
                    ? styles.featuredBadge
                    : styles.completedBadge
                }`}
              >
                {project.status}
              </span>
            </div>
            <div className={styles.projectContent}>
              <h3>{project.title}</h3>
              <span className={styles.categoryTag}>{project.category}</span>
              <p className={styles.description}>{project.description}</p>
              <div className={styles.techStack}>
                {project.techStack.map((tech, idx) => (
                  <span key={idx} className={styles.tech}>
                    {tech}
                  </span>
                ))}
              </div>
              <div className={styles.actions}>
                {project.liveDemo && (
                  <a href={project.liveDemo} target="_blank" rel="noreferrer">
                    Live Demo
                  </a>
                )}
                {project.code && (
                  <a href={project.code} target="_blank" rel="noreferrer">
                    View Code
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
