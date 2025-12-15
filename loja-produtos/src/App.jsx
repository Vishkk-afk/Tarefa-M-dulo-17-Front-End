import Home from './pages/Home'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Catálogo de Produtos</h1>
        <p>Gerencie seu inventário de produtos</p>
      </header>
      <main>
        <Home />
      </main>
      <footer className="app-footer">
        <p>© 2024 - Loja de Produtos</p>
      </footer>
    </div>
  )
}

export default App