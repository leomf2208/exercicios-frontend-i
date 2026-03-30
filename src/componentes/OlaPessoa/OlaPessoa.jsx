import "./OlaPessoa.css";

function OlaPessoa({ nome }) {
  return (
    <div className="ola-container">
      Olá, {nome}!
    </div>
  );
}

export default OlaPessoa;