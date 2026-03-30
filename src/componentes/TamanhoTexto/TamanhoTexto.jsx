import "./TamanhoTexto.css";

function TamanhoTexto({ texto }) {
  const tamanho = texto.length;

  return (
    <div className="tamanho-texto-container">
      O texto tem {tamanho} caracteres
    </div>
  );
}

export default TamanhoTexto;