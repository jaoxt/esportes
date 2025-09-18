import React from "react";
import styles from "./CardEsporte.module.css";

function CardEsporte({ esporte }) {
  return (
    <div className={styles.card}>
      <img src={esporte.imagem} alt={esporte.nome} />
      <div className={styles.info}>
        <h3>{esporte.nome}</h3>
        <p>{esporte.descricao}</p>
      </div>
    </div>
  );
}

export default CardEsporte;
