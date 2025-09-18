import React from "react";
import { competicoes } from "../dados/dados";
import CardCompeticao from "../components/competicoes/CardCompeticao";

function Home() {
  const proximos = competicoes.slice(0,2);
  return (
    <div>
      <h1>Bem-vindo ao SportSite 🏟</h1>
      <p style={{color:"var(--muted)"}}>Tudo sobre esportes, regras e competições em um só lugar!</p>
      <h2 style={{marginTop:"2rem"}}>Próximas Competições</h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:"1rem"}}>
        {proximos.map(c => <CardCompeticao key={c.id} comp={c} />)}
      </div>
    </div>
  );
}

export default Home;
