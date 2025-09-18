import React from "react";
import { esportes } from "../dados/dados";
import CardEsporte from "../components/esportes/CardEsporte";

function ComoFunciona() {
  return (
    <div>
      <h1>Como Funcionam os Esportes</h1>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:"1rem",marginTop:"1rem"}}>
        {esportes.map(e => <CardEsporte key={e.id} esporte={e} />)}
      </div>
    </div>
  );
}

export default ComoFunciona;
