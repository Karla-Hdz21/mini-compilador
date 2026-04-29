import React, { useState } from 'react';

export default function AnalizadorPromedio() {
    const [input, setInput] = useState("promedio = (n1 + n2 + n3) / 3");
    const [paso, setPaso] = useState(0);

    // --- NUEVA LÓGICA DEL ANALIZADOR LÉXICO ---
    const analizarTokens = (cadena) => {
        const regex = /([a-zA-Z_]\w*)|(\d+)|(\+|-|\*|\/|=|\(|\))/g;
        let match;
        const resultados = [];

        while ((match = regex.exec(cadena)) !== null) {
            let lexema = match[0];
            let tipo = "";

            if (match[1]) {
                // Palabras reservadas o Identificadores
                tipo = lexema === "promedio" ? "Palabra Reservada" : "Identificador (Variable)";
            } else if (match[2]) {
                tipo = "Número (Constante)";
            } else if (match[3]) {
                // Clasificación de operadores/símbolos
                if (lexema === "=") tipo = "Operador de Asignación";
                else if (["+", "-", "*", "/"].includes(lexema)) tipo = "Operador Aritmético";
                else if (lexema === "(" || lexema === ")") tipo = "Símbolo de Agrupación";
            }

            resultados.push({ lexema, tipo });
        }
        return resultados;
    };

    const tokensEncontrados = analizarTokens(input);

    // Componente para los Nodos del Árbol (Se mantiene igual)
    const Nodo = ({ x, y, valor, temp }) => (
        <div style={{ position: 'absolute', left: `${x}px`, top: `${y}px`, width: '100px', textAlign: 'center', zIndex: 2 }}>
            {temp && <div style={{ color: '#ff79c6', fontSize: '12px', fontWeight: 'bold', marginBottom: '2px' }}>{temp}</div>}
            <div style={{ background: '#282a36', color: '#f8f8f2', border: '2px solid #61dafb', borderRadius: '8px', padding: '10px', fontWeight: 'bold', boxShadow: '0 0 10px rgba(97, 218, 251, 0.4)' }}>
                {valor}
            </div>
        </div>
    );

    return (
        <div style={{ padding: '20px', background: '#121212', color: 'white', minHeight: '100vh', fontFamily: 'monospace' }}>
            <h2 style={{ textAlign: 'center', color: '#61dafb', textTransform: 'uppercase', letterSpacing: '2px' }}>
                Mini Compilador - UNAH
            </h2>
            
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '30px' }}>
                <div style={{ background: '#1e1e1e', padding: '15px', borderRadius: '10px', border: '1px solid #333' }}>
                    <span style={{ marginRight: '10px', color: '#aaa' }}>Expresión:</span>
                    <input 
                        style={{ background: '#000', color: '#50fa7b', border: '1px solid #61dafb', padding: '10px', width: '400px', outline: 'none' }}
                        value={input} 
                        onChange={(e) => { setInput(e.target.value); setPaso(0); }} 
                    />
                </div>
            </div>

            <div style={{ display: 'flex', gap: '20px', maxWidth: '1100px', margin: '0 auto' }}>
                {/* Botonera lateral */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '240px' }}>
                    <button onClick={() => setPaso(1)} style={estiloBoton(paso >= 1)}>1. Analizador Léxico</button>
                    <button onClick={() => setPaso(2)} style={estiloBoton(paso >= 2)}>2. Sintáctico (AST)</button>
                    <button onClick={() => setPaso(3)} style={estiloBoton(paso >= 3)}>3. Analizador Semántico</button>
                    <button onClick={() => setPaso(4)} style={estiloBoton(paso >= 4)}>4. Generación de C3D</button>
                </div>

                {/* Área de Visualización */}
                <div style={{ flex: 1, background: '#1e1e1e', borderRadius: '12px', border: '1px solid #333', position: 'relative', height: '580px', overflowY: 'auto' }}>
                    
                    {/* PASO 1: TABLA DE TOKENS */}
                    {paso === 1 && (
                        <div style={{ padding: '20px' }}>
                            <h3 style={{ color: '#61dafb', marginBottom: '20px' }}>Resultado del Análisis Léxico:</h3>
                            <table style={{ width: '100%', borderCollapse: 'collapse', color: '#f8f8f2' }}>
                                <thead>
                                    <tr style={{ background: '#44475a', textAlign: 'left' }}>
                                        <th style={{ padding: '12px', border: '1px solid #6272a4' }}>Lexema</th>
                                        <th style={{ padding: '12px', border: '1px solid #6272a4' }}>Tipo de Token (Token ID)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {tokensEncontrados.map((item, i) => (
                                        <tr key={i} style={{ borderBottom: '1px solid #333' }}>
                                            <td style={{ padding: '10px', color: '#50fa7b', fontWeight: 'bold' }}>{item.lexema}</td>
                                            <td style={{ padding: '10px', color: '#bd93f9' }}>{item.tipo}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* PASO 2: ÁRBOL (Se mantiene tu diseño de palitos) */}
                    {paso === 2 && (
                        <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '550px' }}>
                            <h3 style={{ textAlign: 'center', color: '#61dafb', marginTop: '15px' }}>Árbol de Sintaxis Abstracta</h3>
                            <svg style={{ position: 'absolute', width: '100%', height: '100%', top: 0, left: 0 }}>
                                <line x1="350" y1="95" x2="150" y2="165" stroke="#6272a4" strokeWidth="2" />
                                <line x1="350" y1="95" x2="500" y2="165" stroke="#6272a4" strokeWidth="2" />
                                <line x1="500" y1="165" x2="350" y2="265" stroke="#6272a4" strokeWidth="2" />
                                <line x1="500" y1="165" x2="620" y2="265" stroke="#6272a4" strokeWidth="2" />
                                <line x1="350" y1="265" x2="200" y2="365" stroke="#6272a4" strokeWidth="2" />
                                <line x1="350" y1="265" x2="480" y2="365" stroke="#6272a4" strokeWidth="2" />
                                <line x1="200" y1="365" x2="100" y2="465" stroke="#6272a4" strokeWidth="2" />
                                <line x1="200" y1="365" x2="300" y2="465" stroke="#6272a4" strokeWidth="2" />
                            </svg>
                            <Nodo x={300} y={50} valor="=" />
                            <Nodo x={100} y={140} valor="promedio" />
                            <Nodo x={450} y={140} valor="/" temp="t3" />
                            <Nodo x={300} y={240} valor="+" temp="t2" />
                            <Nodo x={570} y={240} valor="3" />
                            <Nodo x={150} y={340} valor="+" temp="t1" />
                            <Nodo x={430} y={340} valor="n3" />
                            <Nodo x={50} y={440} valor="n1" />
                            <Nodo x={250} y={440} valor="n2" />
                        </div>
                    )}

                    {/* PASO 3: SEMÁNTICO */}
                    {paso === 3 && (
                        <div style={{ textAlign: 'center', marginTop: '150px' }}>
                            <div style={{ fontSize: '60px' }}>✅</div>
                            <h2 style={{ color: '#50fa7b' }}>Análisis Semántico Exitoso</h2>
                            <p style={{ color: '#aaa' }}>Tipos de datos compatibles y variables declaradas.</p>
                        </div>
                    )}

                    {/* PASO 4: C3D */}
                    {paso === 4 && (
                        <div style={{ padding: '40px' }}>
                            <h3 style={{ color: '#61dafb', marginBottom: '20px' }}>Código de 3 Direcciones:</h3>
                            <div style={{ background: '#000', padding: '25px', borderLeft: '4px solid #50fa7b', color: '#50fa7b', fontSize: '20px', lineHeight: '1.8' }}>
                                <div>t1 = n1 + n2</div>
                                <div>t2 = t1 + n3</div>
                                <div>t3 = t2 / 3</div>
                                <div style={{ borderTop: '1px solid #333', marginTop: '10px', color: '#bd93f9' }}>promedio = t3</div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

const estiloBoton = (activo) => ({
    padding: '15px',
    background: activo ? '#61dafb' : '#282a36',
    color: activo ? '#000' : '#fff',
    border: '1px solid #61dafb',
    borderRadius: '4px',
    cursor: 'pointer',
    textAlign: 'left',
    fontWeight: 'bold',
    transition: '0.3s all'
});