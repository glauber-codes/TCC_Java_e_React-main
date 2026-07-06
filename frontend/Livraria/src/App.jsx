import { useState } from 'react'
import Home from './pages/Home/Home'
import Header from './Header'
import Sobre from './pages/Sobre/Sobre'
import Historia from './pages/Historia/Historia'
import Galeria from './pages/Galeria/Galeria'
import Parceiros from './pages/Parceiros/Parceiros'
import Comentarios from './pages/Comentarios/Comentarios'
import Login from './pages/Login'
import Dashboard from './components/Dashboard'
import Emprestimo from './components/Emprestimo'
import './App.css'

function App() {
  const [page, setPage] = useState('home')
  const [user, setUser] = useState(null)

  const handleNavigate = (destination) => {
    setPage(destination)
  }

  const handleLogin = (userData) => {
    setUser(userData)
    setPage('dashboard')
  }

  const handleLogout = () => {
    setUser(null)
    setPage('home')
  }

  const renderPage = () => {
    switch (page) {
      case 'sobre':       return <Sobre />
      case 'historia':    return <Historia />
      case 'galeria':     return <Galeria />
      case 'parceiros':   return <Parceiros />
      case 'comentarios': return <Comentarios />
      case 'login':
        if (user) return <Dashboard user={user} onUserUpdate={setUser} onLogout={handleLogout} onNavigate={handleNavigate} />
        return <Login user={user} onLogin={handleLogin} onNavigate={handleNavigate} />
      case 'dashboard':
        if (!user) return <Login user={user} onLogin={handleLogin} onNavigate={handleNavigate} />
        return <Dashboard user={user} onUserUpdate={setUser} onLogout={handleLogout} onNavigate={handleNavigate} />
      case 'emprestimo':
        if (!user) return <Login user={user} onLogin={handleLogin} onNavigate={handleNavigate} />
        return <Emprestimo onNavigate={handleNavigate} />
      default:
        return <Home onNavigate={handleNavigate} isLogged={Boolean(user)} />
    }
  }

  return (
    <div className="app-root">
      <Header onNavigate={handleNavigate} isLogged={Boolean(user)} />
      {renderPage()}
    </div>
  )
}

export default App
