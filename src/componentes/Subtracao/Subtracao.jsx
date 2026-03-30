import "./Subtracao.css";

function Subtracao({ num1, num2 }) {
  const resultado = num1 - num2;

  return (
    <div className="subtracao-container">
      {num1} - {num2} = {resultado}
    </div>
  );
}

export default Subtracao;