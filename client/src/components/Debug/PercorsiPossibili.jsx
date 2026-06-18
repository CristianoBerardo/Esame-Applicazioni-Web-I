import { Fragment } from "react";

export default function PercorsiPossibili({ percorsiPossibili }) {
  return (
    <div>
      Percorsi possibili:
      {percorsiPossibili.map((percorso, index) => (
        <Fragment key={index}>
          {percorso.map((indice, subIndex) => (
            <span key={subIndex}> {indice} </span>
          ))}
          {/* Renderizza il separatore solo se non è l'ultimo elemento */}
          {index < percorsiPossibili.length - 1 && <p></p>}
        </Fragment>
      ))}
    </div>
  );
}
