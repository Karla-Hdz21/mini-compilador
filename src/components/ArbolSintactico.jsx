import React from 'react';

// Estilos base para los nodos
const estilosNodo = {
    background: '#1e1e1e', // Fondo oscuro como tu editor
    color: '#D4D4D4',     // Texto gris claro
    border: '1px solid #444',
    padding: '8px 12px',
    borderRadius: '4px',
    fontFamily: 'monospace',
    textAlign: 'center',
    position: 'relative',
    zIndex: 2,
};

const estilosOperador = {
    color: '#C586C0', // Color rosa para operadores (VScode theme)
    fontWeight: 'bold',
};

// Componente recursivo para dibujar el nodo y sus hijos
const RamaArbol = ({ nodo }) => {
    if (!nodo) return null;

    // Si es una hoja (un número o variable)
    if (!nodo.operador) {
        return (
            <div style={{ ...estilosNodo, background: '#333' }}>
                {nodo.valor}
            </div>
        );
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            {/* El Nodo Operador (t1, t2, t3) */}
            <div style={estilosNodo}>
                {nodo.id_temporal && <div style={{ color: '#aaa', fontSize: '12px' }}>{nodo.id_temporal}</div>}
                <div style={estilosOperador}>{nodo.operador}</div>
            </div>

            {/* Las líneas y los hijos */}
            <div style={{ display: 'flex', position: 'relative', marginTop: '20px' }}>
                
                {/* Línea horizontal que conecta las ramas */}
                <div style={{
                    position: 'absolute',
                    top: '-10px',
                    left: '25%',
                    width: '50%',
                    height: '1px',
                    background: '#555',
                    zIndex: 1,
                }}></div>

                {/* Línea vertical izquierda */}
                <div style={{
                    position: 'absolute',
                    top: '-10px',
                    left: '25%',
                    width: '1px',
                    height: '10px',
                    background: '#555',
                    zIndex: 1,
                }}></div>

                {/* Línea vertical derecha */}
                <div style={{
                    position: 'absolute',
                    top: '-10px',
                    right: '25%',
                    width: '1px',
                    height: '10px',
                    background: '#555',
                    zIndex: 1,
                }}></div>

                {/* Hijo Izquierdo */}
                <div style={{ marginRight: '20px', position: 'relative', zIndex: 2 }}>
                    <RamaArbol nodo={nodo.izquierdo} />
                </div>

                {/* Hijo Derecho */}
                <div style={{ marginLeft: '20px', position: 'relative', zIndex: 2 }}>
                    <RamaArbol nodo={nodo.derecho} />
                </div>
            </div>
        </div>
    );
};

// Componente principal que envuelve el diagrama
const ArbolSintactico = ({ data }) => {
    if (!data) return <p>No hay árbol para mostrar. Ejecuta el análisis sintáctico.</p>;

    return (
        <div style={{ 
            marginTop: '20px', 
            padding: '30px', 
            background: '#111', 
            borderRadius: '8px', 
            border: '1px solid #222',
            color: 'white',
            display: 'flex',
            justifyContent: 'center',
            overflowX: 'auto' // Por si el árbol es muy grande
        }}>
            <div>
                <h4 style={{ textAlign: 'center', color: '#aaaaaa', marginBottom: '30px' }}>
                    Diagrama de Árbol Sintáctico
                </h4>
                <RamaArbol nodo={data} />
            </div>
        </div>
    );
};

export default ArbolSintactico;