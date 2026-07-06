import { useState } from 'react'
import '../index.css'
import { usuarioService } from '../services/usuarioService' // Ensure this matches where you created your service file

export default function Login({ user = null, onLogin = () => {}, onNavigate = () => {} }) {
  const [mode, setMode] = useState('login')
  const [msg, setMsg] = useState('')
  
  // Fields needed for the updated bank database entity
  const [nomeCompleto, setNomeCompleto] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [senhaConfirmacao, setSenhaConfirmacao] = useState('')
  const [cpf, setCpf] = useState('')
  const [tipoConta, setTipoConta] = useState('CORRENTE')

  // Formats CPF as the user types: 000.000.000-00 (max 11 digits)
  const formatarCpf = (valor) => {
    const digits = valor.replace(/\D/g, '').slice(0, 11)
    let formatado = digits
    if (digits.length > 9) {
      formatado = `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`
    } else if (digits.length > 6) {
      formatado = `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`
    } else if (digits.length > 3) {
      formatado = `${digits.slice(0, 3)}.${digits.slice(3)}`
    }
    return formatado
  }

  const handleCpfChange = (e) => {
    setCpf(formatarCpf(e.target.value))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setMsg('')

    if (mode === 'login') {
      // --- REAL LOGIN IMPLEMENTATION ---
      try {
        const usuarioEncontrado = await usuarioService.login(email.trim(), senha)
        // Send the full database record back up to App.jsx state
        onLogin(usuarioEncontrado) 
        onNavigate('home') // Navigate back to the home panel or account view
      } catch (error) {
        setMsg('Email ou senha incorretos, ou usuário não encontrado.')
      }
    } else {
      // --- REAL REGISTER IMPLEMENTATION ---
      if (senha !== senhaConfirmacao) {
        setMsg('As senhas não coincidem. Verifique e tente novamente.')
        return
      }

      try {
        // Generate a random 6-digit banking account number
        const numeroConta = Math.floor(100000 + Math.random() * 900000).toString()

        const novoUsuario = {
          nomeCompleto,
          email: email.trim(),
          senha,
          cpf: cpf.trim(),
          numeroConta,
          tipoConta,
          saldo: 0.00, // Accounts initialize at zero
          observacoes: "Conta aberta via interface sandbox."
        }

        const resultado = await usuarioService.criarUsuario(novoUsuario)
        setMsg(`Conta aberta com sucesso! N°: ${resultado.numeroConta}. Faça login.`)
        
        // Reset registration fields and toggle mode
        setNomeCompleto('')
        setEmail('')
        setCpf('')
        setSenha('')
        setSenhaConfirmacao('')
        setTipoConta('CORRENTE')
        setMode('login')
      } catch (error) {
        setMsg(error.message || 'Falha ao registrar dados no banco MySQL/H2.')
      }
    }
  }

  // If already authenticated, display your logged-in success state
  if (user) {
    return (
      <main className="auth-main">
        <section className="page-hero">
          <h1>Bem-vindo, {user.nomeCompleto || user.name}!</h1>
          <p>Você está autenticado no Internet Banking da Apex.</p>
          <p style={{ marginTop: '10px' }}><strong>Conta:</strong> {user.numeroConta} | <strong>Tipo:</strong> {user.tipoConta}</p>
        </section>
        <div className="auth-action-row" style={{ textAlign: 'center', marginTop: '20px' }}>
          <button className="btn btn-primary" onClick={() => onNavigate('home')}>Acessar Painel</button>
        </div>
      </main>
    )
  }

  return (
    <main className="auth-main">
      <section className="page-hero">
        <h1>{mode === 'login' ? 'Acesso ao Sistema' : 'Abrir Conta Digital'}</h1>
        <p>{mode === 'login' ? 'Insira suas credenciais bancárias.' : 'Preencha o formulário para se tornar correntista.'}</p>
        {msg && <p style={{ color: msg.includes('sucesso') ? 'green' : 'red', fontWeight: 'bold', marginTop: '10px' }}>{msg}</p>}
      </section>

      <section className="auth-form-card">
        <form onSubmit={handleSubmit}>
          
          {mode === 'register' && (
            <label>
              Nome Completo
              <input
                type="text"
                value={nomeCompleto}
                onChange={(e) => setNomeCompleto(e.target.value)}
                placeholder="Seu nome legal completo"
                required
              />
            </label>
          )}

          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              required
            />
          </label>

          <label>
            Senha
            <input
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="Sua senha"
              minLength={6}
              required
            />
          </label>

          {mode === 'register' && (
            <label>
              Confirmar Senha
              <input
                type="password"
                value={senhaConfirmacao}
                onChange={(e) => setSenhaConfirmacao(e.target.value)}
                placeholder="Repita a senha"
                minLength={6}
                required
              />
            </label>
          )}

          {mode === 'register' && (
            <>
              <label>
                CPF
                <input
                  type="text"
                  value={cpf}
                  onChange={handleCpfChange}
                  placeholder="000.000.000-00"
                  maxLength={14}
                  inputMode="numeric"
                  required
                />
              </label>

              <label>
                Tipo de Conta
                <select 
                  value={tipoConta} 
                  onChange={(e) => setTipoConta(e.target.value)}
                  style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid var(--border)', marginTop: '6px', background: 'var(--bg)' }}
                >
                  <option value="CORRENTE">Conta Corrente</option>
                  <option value="POUPANCA">Conta Poupança</option>
                </select>
              </label>
            </>
          )}

          <button type="submit" className="btn btn-primary" style={{ marginTop: '20px' }}>
            {mode === 'login' ? 'Entrar' : 'Registrar e Abrir Conta'}
          </button>
        </form>

        <div className="auth-toggle">
          {mode === 'login' ? (
            <p>
              Não tem conta?{' '}
              <button type="button" className="link-button" onClick={() => { setMode('register'); setMsg(''); }}>
                Criar agora
              </button>
            </p>
          ) : (
            <p>
              Já tem conta?{' '}
              <button type="button" className="link-button" onClick={() => { setMode('login'); setMsg(''); }}>
                Entrar
              </button>
            </p>
          )}
        </div>
      </section>
    </main>
  )
}