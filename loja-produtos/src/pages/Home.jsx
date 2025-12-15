import { useState, useEffect } from 'react'
import ProductCard from '../componentes/ProdutoCard'
import ProductForm from '../componentes/ProdutoForma'
import './Home.css'

const Home = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  
  // Simulação de API com dados mockados
  const mockProducts = [
    {
      id: 1,
      nome: "Smartphone Premium",
      preco: 2999.99,
      descricao: "Smartphone com câmera de 108MP e bateria de longa duração",
      imagem: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=300&fit=crop",
      estoque: 15
    },
    {
      id: 2,
      nome: "Notebook Ultrafino",
      preco: 4599.50,
      descricao: "Notebook com processador de última geração e SSD 1TB",
      imagem: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w-400&h=300&fit=crop",
      estoque: 8
    },
    {
      id: 3,
      nome: "Fones de Ouvido Bluetooth",
      preco: 399.90,
      descricao: "Fones com cancelamento de ruído ativo e 30h de bateria",
      imagem: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
      estoque: 25
    },
    {
      id: 4,
      nome: "Smartwatch Inteligente",
      preco: 899.00,
      descricao: "Monitor de saúde com GPS integrado e resistência à água",
      imagem: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
      estoque: 12
    },
    {
      id: 5,
      nome: "Câmera Profissional",
      preco: 5999.00,
      descricao: "Câmera DSLR com lente intercambiável e gravação 4K",
      imagem: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=300&fit=crop",
      estoque: 5
    },
    {
      id: 6,
      nome: "Console de Videogame",
      preco: 3499.99,
      descricao: "Console de última geração com 1TB de armazenamento",
      imagem: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=300&fit=crop",
      estoque: 0
    }
  ]
  
  // Simular carregamento de API
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true)
      
      // Simular delay de rede
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      setProducts(mockProducts)
      setLoading(false)
    }
    
    fetchProducts()
  }, [])
  
  const handleAddProduct = (newProduct) => {
    setProducts(prevProducts => [newProduct, ...prevProducts])
  }
  
  const totalValue = products.reduce((sum, product) => {
    return sum + (product.preco * product.estoque)
  }, 0)
  
  return (
    <div className="home">
      <div className="stats-container">
        <div className="stat-card">
          <h3>Total de Produtos</h3>
          <p className="stat-value">{products.length}</p>
        </div>
        
        <div className="stat-card">
          <h3>Valor Total em Estoque</h3>
          <p className="stat-value">R$ {totalValue.toFixed(2)}</p>
        </div>
        
        <div className="stat-card">
          <h3>Produtos em Estoque</h3>
          <p className="stat-value">
            {products.filter(p => p.estoque > 0).length}
          </p>
        </div>
      </div>
      
      <ProductForm onAddProduct={handleAddProduct} />
      
      <div className="section-title">
        <h2>Catálogo de Produtos</h2>
        <span className="products-count">{products.length} produtos</span>
      </div>
      
      {loading ? (
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>Carregando produtos...</p>
        </div>
      ) : (
        <>
          {products.length === 0 ? (
            <div className="empty-state">
              <p>Nenhum produto cadastrado. Adicione seu primeiro produto!</p>
            </div>
          ) : (
            <div className="products-grid">
              {products.map(product => (
                <ProductCard key={product.id} produto={product} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default Home