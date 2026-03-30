import "./Multiplicacao.css";

function Multiplicacao({ num1, num2 }) {
  const resultado = num1 * num2;

  return (
    <div className="multiplicacao-container">
      {num1} * {num2} = {resultado}
    </div>
  );
}

export default Multiplicacao;