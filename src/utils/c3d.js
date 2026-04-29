export const generarC3D = (tokens) => {
    // Buscamos los IDs de las notas (n1, n2, n3)
    const notas = tokens.filter(t => t.tipo === "ID" && t.valor.startsWith("n")).map(t => t.valor);
    const destino = tokens.find(t => t.tipo === "ID" && t.valor === "promedio")?.valor || "resultado";
    const divisor = tokens.find(t => t.tipo === "NUM")?.valor || "3";

    if (notas.length < 2) return ["Error en estructura"];

    let lineas = [];
    lineas.push(`t1 = ${notas[0]} + ${notas[1]}`);
    lineas.push(`t2 = t1 + ${notas[2]}`);
    lineas.push(`t3 = t2 / ${divisor}`);
    lineas.push(`${destino} = t3`);

    return lineas;
};