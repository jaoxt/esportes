import React from "react";
import { FaInstagram, FaTwitter, FaFacebook } from "react-icons/fa";
import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© 2025 SportSite - Todos os direitos reservados</p>
      <div className={styles.social}>
        <a href="#"><FaInstagram/></a>
        <a href="#"><FaTwitter/></a>
        <a href="#"><FaFacebook/></a>
      </div>
    </footer>
  );
}

export default Footer;
