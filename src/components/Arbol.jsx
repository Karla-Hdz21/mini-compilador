import React from "react";

function Arbol({ nodo }) {
  if (!nodo) return null;
  return (
    <ul>
      <li>
        {nodo.valor}
        {nodo.izq || nodo.der ? (
          <div style={{ display: "flex", gap: "20px" }}>
            <Arbol nodo={nodo.izq} />
            <Arbol nodo={nodo.der} />
          </div>
        ) : null}
      </li>
    </ul>
  );
}

export default Arbol;