import { useState } from 'react'
import { bancoService } from '../services/bancoService'
import { usuarioService } from '../services/usuarioService'
import '../index.css'
import './Dashboard.css'

export default function Dashboard({ user, onUserUpdate = () => {}, onLogout = () => {}, onNavigate = () => {} }) {
  const [currentUser, setCurrentUserLocal] = useState(user)
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState('')

  // Active panel: 'none' | 'deposito' | 'saque' | 'transferencia' | 'extrato' | 'perfil'
  const [painelAtivo, setPainelAtivo] = useState('none')

  // Deposito
  const [valorDeposito, setValorDeposito] = useState('')

  // Saque
  const [valorSaque, setValorSaque] = useState('')

  // Transferencia
  const [valorTransferencia, setValorTransferencia] = useState('')
  const [destinoTipo, setDestinoTipo] = useState('numeroConta')
  const [destinoValor, setDestinoValor] = useState('')

  // Extrato
  const [extrato, setExtrato] = useState(null)

  // Perfil
  const [perfilNome, setPerfilNome] = useState(currentUser.nomeCompleto || '')
  const [perfilEmail, setPerfilEmail] = useState(currentUser.email || '')
  const [perfilSenhaAtual, setPerfilSenhaAtual] = useState('')
  const [perfilNovaSenha, setPerfilNovaSenha] = useState('')

  const setCurrentUser = (u) => { setCurrentUserLocal(u); onUserUpdate(u) }

  const mostrarMensagem = (texto, sucesso) => {
    setMsg(sucesso ? `✅ ${texto}` : `❌ ${texto}`)
  }

  const togglePainel = (nome) => {
    setMsg('')
    setPainelAtivo(prev => prev === nome ? 'none' : nome)
    if (nome === 'extrato') carregarExtrato()
  }

  const formatarCpf = (valor) => {
    const d = valor.replace(/\D/g, '').slice(0, 11)
    if (d.length > 9) return `${d.slice(0,3)}.${d.slice(3,6)}.${d.slice(6,9)}-${d.slice(9)}`
    if (d.length > 6) return `${d.slice(0,3)}.${d.slice(3,6)}.${d.slice(6)}`
    if (d.length > 3) return `${d.slice(0,3)}.${d.slice(3)}`
    return d
  }

  const handleDepositar = async (e) => {
    e.preventDefault(); setMsg('')
    const valor = parseFloat(valorDeposito)
    if (!valor || valor <= 0) { mostrarMensagem('Insira um valor válido.', false); return }
    setLoading(true)
    try {
      const u = await bancoService.depositar(currentUser.id, valor)
      setCurrentUser(u); setValorDeposito('')
      mostrarMensagem(`Depósito de R$ ${valor.toFixed(2)} realizado!`, true)
    } catch (e) { mostrarMensagem(e.message, false) }
    finally { setLoading(false) }
  }

  const handleSacar = async (e) => {
    e.preventDefault(); setMsg('')
    const valor = parseFloat(valorSaque)
    if (!valor || valor <= 0) { mostrarMensagem('Insira um valor válido.', false); return }
    setLoading(true)
    try {
      const u = await bancoService.sacar(currentUser.id, valor)
      setCurrentUser(u); setValorSaque('')
      mostrarMensagem(`Saque de R$ ${valor.toFixed(2)} realizado!`, true)
    } catch (e) { mostrarMensagem(e.message, false) }
    finally { setLoading(false) }
  }

  const handleTransferir = async (e) => {
    e.preventDefault(); setMsg('')
    const valor = parseFloat(valorTransferencia)
    if (!valor || valor <= 0) { mostrarMensagem('Insira um valor válido.', false); return }
    if (!destinoValor.trim()) { mostrarMensagem('Informe o destino.', false); return }
    setLoading(true)
    try {
      const destino = { [destinoTipo]: destinoValor.trim() }
      const u = await bancoService.transferir(currentUser.id, valor, destino)
      setCurrentUser(u); setValorTransferencia(''); setDestinoValor('')
      mostrarMensagem(`Transferência de R$ ${valor.toFixed(2)} realizada!`, true)
      if (painelAtivo === 'extrato') carregarExtrato()
    } catch (e) { mostrarMensagem(e.message, false) }
    finally { setLoading(false) }
  }

  const carregarExtrato = async () => {
    try {
      const dados = await bancoService.buscarExtrato(currentUser.id)
      setExtrato(dados)
    } catch (e) { mostrarMensagem(e.message, false) }
  }

  const handleAtualizarPerfil = async (e) => {
    e.preventDefault(); setMsg('')
    if (!perfilNome.trim() || !perfilEmail.trim()) { mostrarMensagem('Nome e e-mail são obrigatórios.', false); return }
    if (!perfilSenhaAtual) { mostrarMensagem('Informe sua senha atual.', false); return }
    if (perfilNovaSenha && perfilNovaSenha.length < 6) { mostrarMensagem('A nova senha deve ter no mínimo 6 caracteres.', false); return }
    setLoading(true)
    try {
      const u = await usuarioService.atualizarPerfil(currentUser.id, {
        nomeCompleto: perfilNome.trim(), email: perfilEmail.trim(),
        senhaAtual: perfilSenhaAtual, novaSenha: perfilNovaSenha || undefined
      })
      setCurrentUser(u); setPerfilSenhaAtual(''); setPerfilNovaSenha('')
      mostrarMensagem('Perfil atualizado com sucesso!', true)
    } catch (e) { mostrarMensagem(e.message, false) }
    finally { setLoading(false) }
  }

  const rotuloTipo = (t) => ({ DEPOSITO: 'Depósito', SAQUE: 'Saque', TRANSFERENCIA_ENVIADA: 'Transferência enviada', TRANSFERENCIA_RECEBIDA: 'Transferência recebida' }[t] || t)
  const corTipo = (t) => (t === 'DEPOSITO' || t === 'TRANSFERENCIA_RECEBIDA') ? '#2e7d32' : '#c62828'
  const sinalTipo = (t) => (t === 'DEPOSITO' || t === 'TRANSFERENCIA_RECEBIDA') ? '+' : '-'
  const formatarData = (iso) => new Date(iso).toLocaleString('pt-BR')

  const acoes = [
    { id: 'deposito',      icon: '💰', label: 'Depositar'    },
    { id: 'saque',         icon: '💸', label: 'Sacar'        },
    { id: 'transferencia', icon: '🔄', label: 'Transferir'   },
    { id: 'extrato',       icon: '📋', label: 'Extrato'      },
    { id: 'perfil',        icon: '⚙️',  label: 'Perfil'       },
  ]

  return (
    <main className="dashboard-main">

      {/* ── HERO CARD (Ideia 1: dark balance card) ── */}
      <div className="dash-hero">
        <div className="dash-hero-left">
          <p className="dash-greeting">Olá, {currentUser.nomeCompleto.split(' ')[0]}!</p>
          <p className="dash-account-type">
            {currentUser.tipoConta === 'CORRENTE' ? 'Conta Corrente' : 'Conta Poupança'} · Ag. 0001 · Cta. {currentUser.numeroConta}
          </p>
          <div className="dash-balance-label">Saldo disponível</div>
          <div className="dash-balance">
            R$ {Number(currentUser.saldo || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </div>
        <div className="dash-hero-right">
          <div className="dash-info-pill">💳 {currentUser.cpf}</div>
          <div className="dash-info-pill">✉️ {currentUser.email}</div>
        </div>
      </div>

      {/* ── FEEDBACK MESSAGE ── */}
      {msg && (
        <div className={`dash-msg ${msg.startsWith('✅') ? 'dash-msg-ok' : 'dash-msg-err'}`}>
          {msg}
        </div>
      )}

      {/* ── QUICK ACTION BUTTONS (Ideia 3: action row) ── */}
      <div className="dash-actions">
        {acoes.map(a => (
          <button
            key={a.id}
            className={`dash-action-btn ${painelAtivo === a.id ? 'dash-action-btn--active' : ''}`}
            onClick={() => togglePainel(a.id)}
          >
            <span className="dash-action-icon">{a.icon}</span>
            <span className="dash-action-label">{a.label}</span>
          </button>
        ))}
        <button
          className="dash-action-btn"
          onClick={() => onNavigate('emprestimo')}
        >
          <span className="dash-action-icon">📊</span>
          <span className="dash-action-label">Simular</span>
        </button>
      </div>

      {/* ── PANELS ── */}
      <div className="dash-panels">

        {/* Deposito */}
        {painelAtivo === 'deposito' && (
          <section className="dash-panel">
            <h2>💰 Depositar</h2>
            <form onSubmit={handleDepositar}>
              <label>
                Valor (R$)
                <input type="number" step="0.01" min="0.01" value={valorDeposito}
                  onChange={e => setValorDeposito(e.target.value)} placeholder="Ex: 250.00"
                  disabled={loading} required />
              </label>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Processando...' : 'Confirmar Depósito'}
              </button>
            </form>
          </section>
        )}

        {/* Saque */}
        {painelAtivo === 'saque' && (
          <section className="dash-panel">
            <h2>💸 Sacar</h2>
            <form onSubmit={handleSacar}>
              <label>
                Valor (R$)
                <input type="number" step="0.01" min="0.01" value={valorSaque}
                  onChange={e => setValorSaque(e.target.value)} placeholder="Ex: 100.00"
                  disabled={loading} required />
              </label>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Processando...' : 'Confirmar Saque'}
              </button>
            </form>
          </section>
        )}

        {/* Transferencia */}
        {painelAtivo === 'transferencia' && (
          <section className="dash-panel">
            <h2>🔄 Transferir</h2>
            <form onSubmit={handleTransferir}>
              <label>
                Valor (R$)
                <input type="number" step="0.01" min="0.01" value={valorTransferencia}
                  onChange={e => setValorTransferencia(e.target.value)} placeholder="Ex: 75.00"
                  disabled={loading} required />
              </label>
              <label style={{ marginTop: '10px' }}>
                Identificar destino por
                <select value={destinoTipo}
                  onChange={e => { setDestinoTipo(e.target.value); setDestinoValor('') }}
                  className="dash-select">
                  <option value="numeroConta">Número da Conta</option>
                  <option value="email">E-mail</option>
                  <option value="cpf">CPF</option>
                </select>
              </label>
              <label style={{ marginTop: '10px' }}>
                {destinoTipo === 'numeroConta' && 'Número da Conta de destino'}
                {destinoTipo === 'email' && 'E-mail de destino'}
                {destinoTipo === 'cpf' && 'CPF de destino'}
                <input type="text" value={destinoValor}
                  onChange={e => setDestinoValor(destinoTipo === 'cpf' ? formatarCpf(e.target.value) : e.target.value)}
                  placeholder={destinoTipo === 'numeroConta' ? 'Ex: 100002' : destinoTipo === 'email' ? 'Ex: destino@email.com' : 'Ex: 000.000.000-00'}
                  maxLength={destinoTipo === 'cpf' ? 14 : undefined}
                  disabled={loading} required />
              </label>
              <button type="submit" className="btn btn-primary" style={{ marginTop: '10px' }} disabled={loading}>
                {loading ? 'Processando...' : 'Confirmar Transferência'}
              </button>
            </form>
          </section>
        )}

        {/* Extrato */}
        {painelAtivo === 'extrato' && (
          <section className="dash-panel">
            <h2>📋 Extrato</h2>
            {!extrato && <p>Carregando...</p>}
            {extrato && extrato.length === 0 && <p>Nenhuma transação encontrada.</p>}
            {extrato && extrato.length > 0 && (
              <div className="extrato-list">
                {extrato.map(t => (
                  <div key={t.id} className="extrato-row">
                    <div>
                      <strong>{rotuloTipo(t.tipo)}</strong>
                      <p className="extrato-meta">
                        {formatarData(t.dataHora)}{t.contraparteNome ? ` · ${t.contraparteNome}` : ''}
                      </p>
                    </div>
                    <strong style={{ color: corTipo(t.tipo) }}>
                      {sinalTipo(t.tipo)} R$ {Number(t.valor).toFixed(2)}
                    </strong>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Perfil */}
        {painelAtivo === 'perfil' && (
          <section className="dash-panel">
            <h2>⚙️ Configurações do Perfil</h2>
            <p className="dash-panel-note">CPF, número da conta e tipo de conta não podem ser alterados aqui.</p>
            <form onSubmit={handleAtualizarPerfil}>
              <label>
                Nome Completo
                <input type="text" value={perfilNome} onChange={e => setPerfilNome(e.target.value)} disabled={loading} required />
              </label>
              <label style={{ marginTop: '10px' }}>
                E-mail
                <input type="email" value={perfilEmail} onChange={e => setPerfilEmail(e.target.value)} disabled={loading} required />
              </label>
              <label style={{ marginTop: '10px' }}>
                Nova Senha (deixe em branco para não alterar)
                <input type="password" value={perfilNovaSenha} onChange={e => setPerfilNovaSenha(e.target.value)}
                  placeholder="Mínimo 6 caracteres" minLength={6} disabled={loading} />
              </label>
              <label style={{ marginTop: '10px' }}>
                Senha Atual (obrigatória para confirmar)
                <input type="password" value={perfilSenhaAtual} onChange={e => setPerfilSenhaAtual(e.target.value)}
                  placeholder="Confirme sua senha atual" disabled={loading} required />
              </label>
              <button type="submit" className="btn btn-primary" style={{ marginTop: '10px' }} disabled={loading}>
                {loading ? 'Salvando...' : 'Salvar Alterações'}
              </button>
            </form>
          </section>
        )}

      </div>

      {/* ── LOGOUT ── */}
      <div className="dash-footer">
        <button className="link-button dash-logout" onClick={onLogout}>
          Sair do Banco Diamante
        </button>
      </div>

    </main>
  )
}
