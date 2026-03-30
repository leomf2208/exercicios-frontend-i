import "./NomesOrdenados.css";

function NomesOrdenados({ nomes }) {
  const nomesOrdenados = [...nomes].sort();

  return (
    <ol className="nomes-container">
      {nomesOrdenados.map((nome, index) => (
        <li key={index}>{nome}</li>
      ))}
    </ol>
  );
}

export default NomesOrdenados;