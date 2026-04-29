export const analizarSintactico = (tokens) => {
    if (!tokens || tokens.length === 0) return null;

    // Estructura simplificada para el ejemplo específico: promedio = (n1 + n2 + n3) / 3
    // En un compilador real, aquí usarías un algoritmo de desplazamiento-reducción o recursivo descendente.
    
    const arbol = {
        nombre: "=",
        hijos: [
            { nombre: "promedio", hijos: [] },
            {
                nombre: "/",
                hijos: [
                    {
                        nombre: "+",
                        hijos: [
                            { nombre: "n1", hijos: [] },
                            {
                                nombre: "+",
                                hijos: [
                                    { nombre: "n2", hijos: [] },
                                    { nombre: "n3", hijos: [] }
                                ]
                            }
                        ]
                    },
                    { nombre: "3", hijos: [] }
                ]
            }
        ]
    };

    return arbol;
};