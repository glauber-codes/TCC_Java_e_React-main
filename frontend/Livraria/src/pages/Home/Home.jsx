import { useState } from 'react'
import './../../index.css'
import './../../indexBoxes.css'
import './Home.css'
import logo from '../../assets/logo.png';

function Home({ onNavigate = () => {}, isLogged = false }) {

  const bentoItems = [
    { label: 'Transferências', subtitle: 'Rápidas e seguras',   area: 'bento-box1', nav: isLogged ? 'dashboard' : 'login' },
    { label: 'Depósitos',      subtitle: 'A qualquer hora',     area: 'bento-box2', nav: isLogged ? 'dashboard' : 'login' },
    { label: 'Saques',         subtitle: 'Com praticidade',     area: 'bento-box3', nav: isLogged ? 'dashboard' : 'login' },
    { label: 'Empréstimos',    subtitle: 'Simule agora',        area: 'bento-box4', nav: 'emprestimo'                     },
    { label: 'Extrato',        subtitle: 'Veja seu histórico',  area: 'bento-box5', nav: isLogged ? 'dashboard' : 'login' },
    { label: 'Perfil',         subtitle: 'Gerencie sua conta',  area: 'bento-box6', nav: isLogged ? 'dashboard' : 'login' },
  ]

    const servicos = [
    {
      icon: '🔄',
      titulo: 'Transferências',
      descricao: 'Envie dinheiro para qualquer conta de forma instantânea, identificando o destinatário por número de conta, e-mail ou CPF.',
      nav: isLogged ? 'dashboard' : 'login',
    },
    {
      icon: '💰',
      titulo: 'Depósitos e Saques',
      descricao: 'Movimente seu saldo com segurança a qualquer hora. Todo depósito e saque fica registrado no seu extrato em tempo real.',
      nav: isLogged ? 'dashboard' : 'login',
    },
    {
      icon: '📊',
      titulo: 'Simulador de Crédito',
      descricao: 'Compare juros simples e compostos (Tabela Price) e descubra as melhores condições de empréstimo antes de decidir.',
      nav: 'emprestimo',
    },
    {
      icon: '📋',
      titulo: 'Extrato Detalhado',
      descricao: 'Acompanhe cada movimentação com data, hora, valor e informações completas da contraparte. Transparência total.',
      nav: isLogged ? 'dashboard' : 'login',
    },
    {
      icon: '🔒',
      titulo: 'Segurança Avançada',
      descricao: 'Senhas protegidas com BCrypt, validações em múltiplas camadas e transações atômicas que nunca ficam pela metade.',
      nav: isLogged ? 'dashboard' : 'login',
    },
    {
      icon: '⚙️',
      titulo: 'Gestão de Perfil',
      descricao: 'Atualize seu nome, e-mail e senha com confirmação segura. Seus dados bancários essenciais ficam sempre protegidos.',
      nav: isLogged ? 'dashboard' : 'login',
    }]
  return (
    <main className="home-wrapper">

      {/* Hero Banner — sample's exact structure */}
      <div className="hero-banner" style={{backgroundColor: 'rgba(241, 241, 241, 0.9)'}}>
        <div style={{backgroundImage: 
          'linear-gradient(to right, rgba(241, 241, 241, 0.9)', width: '100%', height: '100%', display: 'flex',
          borderColor: 'rgba(185, 136, 59, 0.5)', borderWidth: '4px', borderStyle: 'double', borderRadius: '3px', overflow: 'hidden', margin: 'auto'}}>
          <div className="hero-text" style={{justifyContent:'right', alignItems:'center', width: '50%', height: '100%'}}>
            <h1 style={{color: 'rgba(185, 136, 59, 0.85)'}}>Banco Diamante</h1>
            <p style={{color: 'rgba(10, 22, 40, 0.7)', textWrap:'balance', padding:'1rem'}}>Simples, seguro e sempre disponível</p>
            <p style={{color: 'rgba(10, 22, 40, 0.7)', textWrap:'balance', padding:'1rem'}}>Abra sua conta gratuitamente e tenha acesso a transferências instantâneas,
              simulador de crédito, extrato detalhado e muito mais — com a segurança
              de um sistema desenvolvido em Java e React.</p>
            <span className="hero-trust-item">-Conta 100% gratuita    -</span>
              <span className="hero-trust-item">Sem taxas ocultas    -</span>
              <span className="hero-trust-item">Disponível 24h</span>
          </div>
          <div style={{ width: '40%', height: '40%', justifyContent: 'center', alignItems: 'right', alignItems: 'center', justifyItems: 'center'}}>
            <img src={logo} alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        </div>
      </div>

    {/* Categorias rápidas — sample's exact structure */}
    <div 
      className="quick-cats" 
      style={{
        display: 'flex', 
        justifyContent: 'center', // <-- Changed from justifyItems
        alignItems: 'center', 
        flexWrap: 'wrap', 
        gap: '1rem', 
        padding: '1rem 2rem'
      }}
    >
      {bentoItems.map((item) => (
        <button key={item.label} className="cat-btn" onClick={() => onNavigate(item.nav)}
          style={{
            flex: '1 1 40px', // flex-grow: 1, flex-shrink: 1, flex-basis: 200px
            maxWidth: '200px'  // Optional: Prevents buttons from getting cartoonishly huge on massive screens
          }}
        >
      <span>{item.label}</span>
    </button>
  ))}
    </div>

      {/* ── NOSSOS SERVIÇOS ── */}
      <section className="bento-wrapper">
        <div className="services-section-head">
          <span className="services-eyebrow">O que oferecemos</span>
          <h2>Nossos Serviços</h2>
          <p>
            Tudo o que você precisa para gerenciar seu dinheiro com segurança,
            agilidade e total transparência — em um único lugar.
          </p>
        </div>

        <div className="services-cards-grid">
          {servicos.map((s) => (
            <button
              key={s.titulo}
              className="service-feature-card"
              onClick={() => onNavigate(s.nav)}
            >
              <span className="sfc-icon">{s.icon}</span>
              <h3 className="sfc-title">{s.titulo}</h3>
              <p className="sfc-desc">{s.descricao}</p>
              <span className="sfc-link">Acessar →</span>
            </button>
          ))}
        </div>

      </section>

    </main>
  )
}

export default Home
