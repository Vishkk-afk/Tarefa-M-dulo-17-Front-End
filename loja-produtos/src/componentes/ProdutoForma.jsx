import { useState } from 'react'
import './ProdutoForma.css'

const ProdutoForma = ({ onAddProduct }) => {
  const [formData, setFormData] = useState({
    nome: '',
    preco: '',
    descricao: '',
    imagem: '',
    estoque: '10'
  })
  
  const [errors, setErrors] = useState({})
  
  const validadacaoForma = () => {
    const newErrors = {}
    
    if (!formData.nome.trim()) {
      newErrors.nome = 'Nome do produto é obrigatório'
    }
    
    if (!formData.preco || parseFloat(formData.preco) <= 0) {
      newErrors.preco = 'Preço deve ser maior que zero'
    }
    
    if (!formData.descricao.trim()) {
      newErrors.descricao = 'Descrição é obrigatória'
    }
    
    return newErrors
  }
  
  const handleSubmit = (e) => {
    e.preventDefault()
    
    const formErrors = validadacaoForma()
    
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors)
      return
    }
    
    const newProduct = {
      ...formData,
      id: Date.now(), // ID único baseado no timestamp
      preco: parseFloat(formData.preco),
      estoque: parseInt(formData.estoque),
      imagem: formData.imagem || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop'
    }
    
    onAddProduct(newProduct)
    
    // Reset form
    setFormData({
      nome: '',
      preco: '',
      descricao: '',
      imagem: '',
      estoque: '10'
    })
    
    setErrors({})
  }
  
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }
  
  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h2 className="form-title">Cadastrar Novo Produto</h2>
      
      <div className="form-group">
        <label htmlFor="nome" className="form-label">
          Nome do Produto *
        </label>
        <input
          type="text"
          id="nome"
          name="nome"
          value={formData.nome}
          onChange={handleChange}
          className={`form-input ${errors.nome ? 'error' : ''}`}
          placeholder="Digite o nome do produto"
        />
        {errors.nome && <span className="error-message">{errors.nome}</span>}
      </div>
      
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="preco" className="form-label">
            Preço (R$) *
          </label>
          <input
            type="number"
            id="preco"
            name="preco"
            value={formData.preco}
            onChange={handleChange}
            className={`form-input ${errors.preco ? 'error' : ''}`}
            placeholder="0.00"
            min="0.01"
            step="0.01"
          />
          {errors.preco && <span className="error-message">{errors.preco}</span>}
        </div>
        
        <div className="form-group">
          <label htmlFor="estoque" className="form-label">
            Estoque Inicial
          </label>
          <input
            type="number"
            id="estoque"
            name="estoque"
            value={formData.estoque}
            onChange={handleChange}
            className="form-input"
            min="0"
          />
        </div>
      </div>
      
      <div className="form-group">
        <label htmlFor="descricao" className="form-label">
          Descrição *
        </label>
        <textarea
          id="descricao"
          name="descricao"
          value={formData.descricao}
          onChange={handleChange}
          className={`form-textarea ${errors.descricao ? 'error' : ''}`}
          placeholder="Descreva o produto..."
          rows="4"
        />
        {errors.descricao && <span className="error-message">{errors.descricao}</span>}
      </div>
      
      <div className="form-group">
        <label htmlFor="imagem" className="form-label">
          URL da Imagem (opcional)
        </label>
        <input
          type="url"
          id="imagem"
          name="imagem"
          value={formData.imagem}
          onChange={handleChange}
          className="form-input"
          placeholder="https://exemplo.com/imagem.jpg"
        />
        <small className="form-help">
          Deixe em branco para usar uma imagem padrão
        </small>
      </div>
      
      <button type="submit" className="submit-button">
        Adicionar Produto
      </button>
      
      <p className="form-note">
        * Campos obrigatórios
      </p>
    </form>
  )
}

export default ProdutoForma