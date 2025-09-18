import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaRunning } from "react-icons/fa";
import styles from "./Navbar.module.css";

function Navbar() {
  const location = useLocation();
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}><FaRunning/> SportSite</Link>
        <nav>
          <ul className={styles.menu}>
            <li className={location.pathname === "/" ? styles.active : ""}><Link to="/">Início</Link></li>
            <li className={location.pathname === "/como-funciona" ? styles.active : ""}><Link to="/como-funciona">Como Funciona</Link></li>
            <li className={location.pathname === "/competicoes" ? styles.active : ""}><Link to="/competicoes">Competições</Link></li>
            <li className={location.pathname === "/times" ? styles.active : ""}><Link to="/times">Times & Atletas</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
