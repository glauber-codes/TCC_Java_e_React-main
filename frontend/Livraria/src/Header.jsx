import { useState } from 'react'
import './App.css'

export default function Header({ onNavigate = () => {}, isLogged = false }) {
  const [busca, setBusca] = useState('')

  return (
    <header>
      {/* Top bar: logo + search + account icons — sample's exact structure */}
      <div className="topbar">
        <div className="topbar-logo">
          <span className="logo-title">BANCO</span>
          <span className="logo-sub">DIAMANTE</span>
        </div>

        <div className="topbar-search">
          <input
            type="text"
            placeholder="Buscar serviços, informações..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
          <button className="search-btn" aria-label="Buscar">🔍</button>
        </div>

        <div className="topbar-icons">
          <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('sobre') }}>
            <span className="icon">🏦</span>
            <span>Sobre o Banco</span>
          </a>
          <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('emprestimo') }}>
            <span className="icon">📊</span>
            <span>Simular Empréstimo</span>
          </a>
          <a href="#" onClick={(e) => { e.preventDefault(); onNavigate(isLogged ? 'dashboard' : 'login') }}>
            <span className="icon">👤</span>
            <span>{isLogged ? 'Minha Conta' : 'Faça seu login'}</span>
          </a>
        </div>
      </div>

      {/* Navbar — sample's exact structure */}
      <nav className="navbar">
        <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('home') }}>Início</a>
        <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('sobre') }}>Sobre</a>
        <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('historia') }}>História</a>
        <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('galeria') }}>Galeria</a>
        <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('parceiros') }}>Parceiros</a>
        <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('comentarios') }}>Comentários</a>
        <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('emprestimo') }}>Simulador</a>
        <a
          href="#"
          className="nav-descobrir"
          onClick={(e) => { e.preventDefault(); onNavigate(isLogged ? 'dashboard' : 'login') }}
        >
          {isLogged ? 'Painel →' : 'Abrir Conta →'}
        </a>
      </nav>
    </header>
  )
}
