import "./NumerosImpares.css";

function NumerosImpares({ numeros }) {
  const impares = numeros.filter(numero => numero % 2 !== 0);

  return (
    <ul className="listaImpares">
      {impares.map((numero, index) => (
        <li key={index}>{numero}</li>
      ))}
    </ul>
  );
}

export default NumerosImpares;