import React from "react";
import styles from "./CardCompeticao.module.css";

function CardCompeticao({ comp }) {
  return (
    <div className={styles.card}>
      <h3>{comp.nome}</h3>
      <p><strong>Data:</strong> {new Date(comp.data).toLocaleDateString()}</p>
      <p><strong>Local:</strong> {comp.local}</p>
    </div>
  );
}

export default CardCompeticao;
