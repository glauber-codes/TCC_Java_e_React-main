import { useState } from 'react'
import { emprestimoService } from '../services/emprestimoService'
import '../index.css'

export default function Emprestimo({ onNavigate = () => {} }) {
  const [valor, setValor] = useState('')
  const [taxa, setTaxa] = useState('')
  const [parcelas, setParcelas] = useState('')
  const [loading, setLoading] = useState(false)
  const [erro, setErro] = useState('')
  const [resultado, setResultado] = useState(null)
  const [metodoSelecionado, setMetodoSelecionado] = useState('jurosCompostos')
  const [mostrarTabela, setMostrarTabela] = useState(false)

  const handleSimular = async (e) => {
    e.preventDefault()
    setErro('')
    setResultado(null)

    const valorNum = parseFloat(valor)
    const taxaNum = parseFloat(taxa)
    const parcelasNum = parseInt(parcelas, 10)

    if (!valorNum || valorNum <= 0) {
      setErro('Insira um valor de empréstimo válido.')
      return
    }
    if (isNaN(taxaNum) || taxaNum < 0) {
      setErro('Insira uma taxa de juros válida.')
      return
    }
    if (!parcelasNum || parcelasNum <= 0 || parcelasNum > 360) {
      setErro('Insira um número de parcelas entre 1 e 360.')
      return
    }

    setLoading(true)
    try {
      const dados = await emprestimoService.simular(valorNum, taxaNum, parcelasNum)
      setResultado(dados)
    } catch (err) {
      setErro(err.message)
    } finally {
      setLoading(false)
    }
  }

  const metodo = resultado ? resultado[metodoSelecionado] : null

  return (
    <main className="auth-main" style={{ maxWidth: '650px', margin: '40px auto' }}>
      <section className="page-hero" style={{ paddingBottom: '10px' }}>
        <h1>Simulador de Empréstimo</h1>
        <p>Compare o custo do seu crédito pelos métodos de juros simples e compostos.</p>
      </section>

      <section className="auth-form-card" style={{ marginBottom: '20px' }}>
        <form onSubmit={handleSimular}>
          <label>
            Valor Desejado (R$)
            <input
              type="number"
              step="0.01"
              min="0.01"
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              placeholder="Ex: 5000.00"
              disabled={loading}
              required
            />
          </label>

          <label style={{ marginTop: '10px' }}>
            Taxa de Juros Mensal (%)
            <input
              type="number"
              step="0.01"
              min="0"
              value={taxa}
              onChange={(e) => setTaxa(e.target.value)}
              placeholder="Ex: 2.5"
              disabled={loading}
              required
            />
          </label>

          <label style={{ marginTop: '10px' }}>
            Número de Parcelas (meses)
            <input
              type="number"
              step="1"
              min="1"
              max="360"
              value={parcelas}
              onChange={(e) => setParcelas(e.target.value)}
              placeholder="Ex: 12"
              disabled={loading}
              required
            />
          </label>

          <button type="submit" className="btn btn-primary" style={{ marginTop: '15px' }} disabled={loading}>
            {loading ? 'Calculando...' : 'Simular'}
          </button>
        </form>

        {erro && (
          <p style={{ color: 'red', fontWeight: 'bold', marginTop: '15px', textAlign: 'center' }}>❌ {erro}</p>
        )}
      </section>

      {resultado && (
        <>
          {/* Comparativo */}
          <section className="auth-form-card" style={{ marginBottom: '20px' }}>
            <h2 style={{ marginBottom: '15px', fontSize: '1.2rem' }}>Comparativo</h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <button
                type="button"
                onClick={() => setMetodoSelecionado('jurosSimples')}
                className="btn"
                style={{
                  padding: '15px',
                  borderRadius: '8px',
                  border: metodoSelecionado === 'jurosSimples' ? '2px solid #2e7d32' : '1px solid var(--border)',
                  background: metodoSelecionado === 'jurosSimples' ? 'var(--code-bg)' : 'transparent',
                  cursor: 'pointer'
                }}
              >
                <strong>Juros Simples</strong>
                <p style={{ fontSize: '1.3rem', margin: '8px 0 0 0' }}>
                  R$ {resultado.jurosSimples.valorParcela.toFixed(2)} <span style={{ fontSize: '0.8rem' }}>/mês</span>
                </p>
                <p style={{ fontSize: '0.85rem', color: 'var(--text)' }}>
                  Total: R$ {resultado.jurosSimples.valorTotal.toFixed(2)}
                </p>
              </button>

              <button
                type="button"
                onClick={() => setMetodoSelecionado('jurosCompostos')}
                className="btn"
                style={{
                  padding: '15px',
                  borderRadius: '8px',
                  border: metodoSelecionado === 'jurosCompostos' ? '2px solid #2e7d32' : '1px solid var(--border)',
                  background: metodoSelecionado === 'jurosCompostos' ? 'var(--code-bg)' : 'transparent',
                  cursor: 'pointer'
                }}
              >
                <strong>Juros Compostos</strong>
                <p style={{ fontSize: '1.3rem', margin: '8px 0 0 0' }}>
                  R$ {resultado.jurosCompostos.valorParcela.toFixed(2)} <span style={{ fontSize: '0.8rem' }}>/mês</span>
                </p>
                <p style={{ fontSize: '0.85rem', color: 'var(--text)' }}>
                  Total: R$ {resultado.jurosCompostos.valorTotal.toFixed(2)}
                </p>
              </button>
            </div>

            <p style={{ fontSize: '0.85rem', color: 'var(--text)', marginTop: '15px' }}>
              <strong>Nota:</strong> juros compostos (Tabela Price) é o método usado na grande
              maioria dos empréstimos e financiamentos reais, com parcelas de valor fixo.
              Juros simples é mostrado aqui para fins de comparação didática.
            </p>
          </section>

          {/* Resumo do metodo selecionado */}
          <section className="auth-form-card" style={{ marginBottom: '20px' }}>
            <h2 style={{ marginBottom: '15px', fontSize: '1.2rem' }}>
              Resumo — {metodoSelecionado === 'jurosSimples' ? 'Juros Simples' : 'Juros Compostos'}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <p><strong>Valor solicitado:</strong> R$ {resultado.valorSolicitado.toFixed(2)}</p>
              <p><strong>Taxa de juros mensal:</strong> {resultado.taxaJurosMensal}%</p>
              <p><strong>Parcelas:</strong> {resultado.parcelas}x de R$ {metodo.valorParcela.toFixed(2)}</p>
              <p><strong>Total de juros pagos:</strong> R$ {metodo.jurosTotal.toFixed(2)}</p>
              <p><strong>Valor total a pagar:</strong> R$ {metodo.valorTotal.toFixed(2)}</p>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              style={{ marginTop: '15px' }}
              onClick={() => setMostrarTabela(!mostrarTabela)}
            >
              {mostrarTabela ? 'Ocultar Tabela de Parcelas' : 'Ver Tabela de Parcelas'}
            </button>

            {mostrarTabela && (
              <div style={{ marginTop: '15px', overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid var(--border)' }}>
                      <th style={{ textAlign: 'left', padding: '6px' }}>Parcela</th>
                      <th style={{ textAlign: 'right', padding: '6px' }}>Valor</th>
                      <th style={{ textAlign: 'right', padding: '6px' }}>Juros</th>
                      <th style={{ textAlign: 'right', padding: '6px' }}>Amortização</th>
                      <th style={{ textAlign: 'right', padding: '6px' }}>Saldo Devedor</th>
                    </tr>
                  </thead>
                  <tbody>
                    {metodo.tabela.map((linha) => (
                      <tr key={linha.parcela} style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '6px' }}>{linha.parcela}</td>
                        <td style={{ textAlign: 'right', padding: '6px' }}>R$ {linha.valorParcela.toFixed(2)}</td>
                        <td style={{ textAlign: 'right', padding: '6px' }}>R$ {linha.juros.toFixed(2)}</td>
                        <td style={{ textAlign: 'right', padding: '6px' }}>R$ {linha.amortizacao.toFixed(2)}</td>
                        <td style={{ textAlign: 'right', padding: '6px' }}>R$ {linha.saldoDevedor.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}

      <section className="auth-form-card">
        <div className="auth-action-row" style={{ textAlign: 'center' }}>
          <button className="link-button" onClick={() => onNavigate('dashboard')}>
            Voltar ao Painel
          </button>
        </div>
      </section>
    </main>
  )
}
