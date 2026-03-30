import "./Calculadora.css";

function Calculadora({ num1, num2, operacao }) {
  let resultado;
  let simbolo;

  switch (operacao) {
    case "soma":
      resultado = num1 + num2;
      simbolo = "+";
      break;
    case "subtracao":
      resultado = num1 - num2;
      simbolo = "-";
      break;
    case "multiplicacao":
      resultado = num1 * num2;
      simbolo = "*";
      break;
    case "divisao":
      resultado = num1 / num2;
      simbolo = "/";
      break;
    default:
      resultado = "Operação inválida";
  }

  return (
    <div className="calculadora-container">
      {num1} {simbolo} {num2} = {resultado}
    </div>
  );
}

export default Calculadora;