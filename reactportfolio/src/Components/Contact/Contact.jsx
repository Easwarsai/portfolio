import React from "react";
import styles from "./Contact.module.css";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaCommentDots,
  FaPhoneAlt,
  FaMapMarkerAlt
} from "react-icons/fa";

// Social links
const GITHUB = "https://github.com/Easwarsai";
const LINKEDIN = "https://www.linkedin.com/in/esarapu-easwar-sai-venkata-vara-prasad-49922528b/";
const TWITTER = "https://x.com/easwar_yadav";
const WHATSAPP = "https://wa.me/919346641737?text=Hi%20Easwar%20Sai%20–%20I%20found%20your%20portfolio%20and%20want%20to%20connect";

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();

    const name = `${e.target.first.value.trim()} ${e.target.last.value.trim()}`;
    const email = e.target.email.value.trim();
    const message = e.target.message.value.trim();

    const subject = encodeURIComponent(`Message from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);

    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=easwarsaiesarapu@gamil.com&su=${subject}&body=${body}`
    );
  };

  return (
    <section className={styles.contactSection} id="contact">
      <div className={styles.container}>
        <aside className={styles.asidePanel}>
          <h2>Get in touch</h2>
          <p className={styles.asideLead}>
            Hi, I’m <strong>Easwar Sai Esarapu</strong>, a passionate developer who loves
            building modern applications and solving real-world problems with clean and creative code.
          </p>

          <div className={styles.infoBlock}>
            <h4><FaMapMarkerAlt style={{ marginRight: "8px" }} /> Visit me</h4>
            <p>
              Kirlampudi, Kakinada District,<br />
              Kirlampudi mandal,<br />
              Gowthu vari Street, 6-16
            </p>
          </div>

          <div className={styles.infoBlock}>
            <h4><FaEnvelope style={{ marginRight: "8px" }} /> Contact information</h4>
            <p>
              Personal Email<br />
              easwarsaiesarapu@gamil.com
            </p>
            <p>
              Professional Email<br />
              2200032378cseh@gamil.com
            </p>
          </div>

          <div className={styles.infoBlock}>
            <h4><FaPhoneAlt style={{ marginRight: "8px" }} /> Call</h4>
            <p>(+91) 9346641737</p>
          </div>

          {/* Social Links */}
          <div className={styles.infoBlock}>
            <h4>Social media</h4>
            <div className={styles.socialLinks}>
              <a href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="github">
                <FaGithub />
              </a>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="linkedin">
                <FaLinkedin />
              </a>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="whatsapp">
                <FaCommentDots />
              </a>
              <a href={TWITTER} target="_blank" rel="noopener noreferrer" aria-label="twitter">
                <FaTwitter />
              </a>
            </div>
          </div>
        </aside>

        {/* Form Section */}
        <main className={styles.formPanel}>
          <form className={styles.formGrid} onSubmit={handleSubmit}>
            <div className={styles.colRow}>
              <input name="first" placeholder="First Name" required />
              <input name="last" placeholder="Last Name" required />
            </div>

            <input name="company" placeholder="Company Name" />
            <input type="email" name="email" placeholder="Email" required />
            <input name="phone" placeholder="Phone Number" />

            <textarea
              name="message"
              rows="6"
              placeholder="Tell me what we can help you with"
            ></textarea>

            <label className={styles.checkbox}>
              <input type="checkbox" /> I'd like to receive more information
              about company, I understand and agree to the Privacy Policy
            </label>

            <button className={styles.sendLarge} type="submit">
              Send Message
            </button>
          </form>
        </main>
      </div>
    </section>
  );
};

export default Contact;
