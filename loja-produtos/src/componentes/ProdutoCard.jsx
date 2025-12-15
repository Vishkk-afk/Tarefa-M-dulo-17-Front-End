import './ProdutoCard.css'

const ProdutoCard = ({ produto }) => {
  return (
    <div className="product-card">
      <div className="product-image">
        {produto.imagem ? (
          <img src={produto.imagem} alt={produto.nome} />
        ) : (
          <div className="product-image-placeholder">
            📦
          </div>
        )}
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{produto.nome}</h3>
        
        <div className="product-price">
          <span className="price-label">Preço:</span>
          <span className="price-value">
            R$ {produto.preco.toFixed(2)}
          </span>
        </div>
        
        <div className="product-description">
          <p>{produto.descricao}</p>
        </div>
        
        <div className="product-details">
          <span className="product-id">ID: {produto.id}</span>
          <span className={`product-status ${produto.estoque > 0 ? 'in-stock' : 'out-of-stock'}`}>
            {produto.estoque > 0 ? 'Em estoque' : 'Esgotado'}
          </span>
        </div>
      </div>
    </div>
  )
}

export default ProdutoCard