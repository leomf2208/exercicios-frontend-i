import './ListaProdutos.css'

function ListaProdutos ({ produtos }) {
  return (
    <div className="lista-container">
      {produtos}!
    </div>
  );
}

export default ListaProdutos;
