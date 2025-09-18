import React from "react";
import { competicoes } from "../dados/dados";
import CardCompeticao from "../components/competicoes/CardCompeticao";

function Competicoes() {
  return (
    <div>
      <h1>Competições</h1>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:"1rem",marginTop:"1rem"}}>
        {competicoes.map(c => <CardCompeticao key={c.id} comp={c} />)}
      </div>
    </div>
  );
}

export default Competicoes;
