import React from "react";
import { times } from "../dados/dados";

function Times() {
  return (
    <div>
      <h1>Times & Atletas</h1>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:"1rem",marginTop:"1rem"}}>
        {times.map(t => (
          <div key={t.id} style={{background:"var(--card)",padding:"1rem",borderRadius:"10px",textAlign:"center"}}>
            <img src={t.logo} alt={t.nome} style={{width:"100px"}} />
            <h3>{t.nome}</h3>
            <p style={{color:"var(--muted)"}}>{t.esporte}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Times;
