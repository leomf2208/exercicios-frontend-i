import "./Divisao.css";

function Divisao({ num1, num2 }) {
  const resultado = num1 / num2;

  return (
    <div className="divisao-container">
      {num1} / {num2} = {resultado}
    </div>
  );
}

export default Divisao;