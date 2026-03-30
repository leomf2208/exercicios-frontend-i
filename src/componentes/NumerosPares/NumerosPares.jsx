import "./NumerosPares.css";

function NumerosPares({ numeros }) {
  const pares = numeros.filter(numero => numero % 2 === 0);

  return (
    <ul className="listaPares">
      {pares.map((numero, index) => (
        <li key={index}>{numero}</li>
      ))}
    </ul>
  );
}

export default NumerosPares;