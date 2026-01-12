import React, { useState } from "react";

function TablaMultiplicar() {
  const [numero, setNumero] = useState("");
  const [limite, setLimite] = useState("");
  const [resultados, setResultados] = useState([]);

  const generarTabla = (e) => {
    e.preventDefault();

    const n = Number(numero);
    const l = Number(limite);

    if (n <= 0 || l <= 0 || isNaN(n) || isNaN(l)) {
      alert("Ingresa solo números positivos");
      return;
    }

    const tabla = [];
    for (let i = 1; i <= l; i++) {
      tabla.push(`${n} x ${i} = ${n * i}`);
    }

    setResultados(tabla);
  };

  return (
    <div>
      <h2>Tabla de Multiplicar</h2>

      <form onSubmit={generarTabla}>
        <div>
          <label>Número:</label>
          <input
            type="number"
            value={numero}
            onChange={(e) => setNumero(e.target.value)}
          />
        </div>

        <div>
          <label>Límite:</label>
          <input
            type="number"
            value={limite}
            onChange={(e) => setLimite(e.target.value)}
          />
        </div>

        <button type="submit">Generar</button>
      </form>

      <ul>
        {resultados.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default TablaMultiplicar;

