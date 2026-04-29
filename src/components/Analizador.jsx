import React, { useState } from "react";
import { construirArbol, generarC3DdesdeArbol } from "../utils/parser";
import Arbol from "./Arbol";

function Analizador() {
  const [expr, setExpr] = useState("");
  const [tokens, setTokens] = useState([]);
  const [arbol, setArbol] = useState(null);
  const [c3d, setC3D] = useState([]);

  const analizar = () => {
    const tks = expr.replace(/[()]/g, "").split(" ");
    setTokens(tks);

    const arbolConstruido = construirArbol(tks);
    setArbol(arbolConstruido);

    const temporales = generarC3DdesdeArbol(arbolConstruido);
    setC3D(temporales);
  };

  return (
    <div className="analizador">
      <h2>Analizador de Expresiones</h2>
      <input
        type="text"
        placeholder="Escribe la expresión (ej: 2 * a + b - 3)"
        value={expr}
        onChange={(e) => setExpr(e.target.value)}
        style={{ width: "100%", marginBottom: "10px" }}
      />
      <button onClick={analizar}>Analizar</button>

      {tokens.length > 0 && (
        <div>
          <h3>🔹 Tokens</h3>
          <p>{JSON.stringify(tokens)}</p>

          <h3>🔹 Árbol Sintáctico</h3>
          <Arbol nodo={arbol} />

          <h3>🔹 Código Intermedio (C3D)</h3>
          <pre>
            {c3d.map((linea, i) => (
              <div key={i}>{linea}</div>
            ))}
          </pre>
        </div>
      )}
    </div>
  );
}

export default Analizador;