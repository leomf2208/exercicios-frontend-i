import "./Soma.css";

function Soma({ num1, num2 }) {
  const resultado = num1 + num2;

  return (
    <div className="soma">
      {num1} + {num2} = {resultado}
    </div>
  );
}

export default Soma;