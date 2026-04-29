// Construcción de árbol sintáctico usando precedencia de operadores
export function construirArbol(tokens) {
  const operadores = [];
  const operandos = [];
  const precedencia = { "+": 1, "-": 1, "*": 2, "/": 2 };

  tokens.forEach((tk) => {
    if (!isNaN(tk) || /^[a-zA-Z]\w*$/.test(tk)) {
      // Es número o variable
      operandos.push({ valor: tk });
    } else if (["+", "-", "*", "/"].includes(tk)) {
      while (
        operadores.length > 0 &&
        precedencia[operadores[operadores.length - 1]] >= precedencia[tk]
      ) {
        const op = operadores.pop();
        const der = operandos.pop();
        const izq = operandos.pop();
        operandos.push({ valor: op, izq, der });
      }
      operadores.push(tk);
    }
  });

  while (operadores.length > 0) {
    const op = operadores.pop();
    const der = operandos.pop();
    const izq = operandos.pop();
    operandos.push({ valor: op, izq, der });
  }

  return operandos.pop();
}

// Generación de C3D recorriendo el árbol
export function generarC3DdesdeArbol(nodo) {
  let contador = 1;
  let temporales = [];

  function recorrer(n) {
    if (!n.izq && !n.der) return n.valor;
    const izq = recorrer(n.izq);
    const der = recorrer(n.der);
    const temp = `t${contador++}`;
    temporales.push(`${temp} = ${izq} ${n.valor} ${der}`);
    return temp;
  }

  const resultado = recorrer(nodo);
  temporales.push(`resultado = ${resultado}`);
  return temporales;
}