import '../../index.css'
import './Historia.css'

export default function Historia() {
  const timelineItems = [
    {
      year: '2020',
      title: 'A Ideia',
      description: 'Um grupo de estudantes de tecnologia percebeu que o acesso a serviços bancários digitais ainda era complexo e burocrático. A semente do Banco Diamante foi plantada.'
    },
    {
      year: '2021',
      title: 'O Projeto',
      description: 'O desenvolvimento começou — backend em Java com Spring Boot, banco de dados relacional e interface moderna em React. A segurança foi prioridade desde o primeiro dia.'
    },
    {
      year: '2022',
      title: 'Primeiras Operações',
      description: 'O sistema passou a suportar transferências, depósitos e saques em tempo real. Os primeiros usuários puderam abrir conta, movimentar saldo e acompanhar o extrato.'
    },
    {
      year: '2023',
      title: 'Expansão dos Serviços',
      description: 'Adicionamos o simulador de empréstimos com juros simples e compostos (Tabela Price), configurações de perfil com troca de senha segura e registro detalhado de transações.'
    },
    {
      year: '2024',
      title: 'Consolidação',
      description: 'O Banco Diamante tornou-se uma plataforma completa: autenticação com BCrypt, transferências por conta, e-mail ou CPF, extrato em tempo real e design responsivo.'
    },
  ]

  return (
    <main className="historia-main">

      {/* Hero Section — sample's exact structure */}
      <section className="historia-hero">
        <h1>Nossa História</h1>
        <p>Conheça a jornada que transformou uma ideia em um banco digital completo e seguro</p>
      </section>

      {/* Content Section — sample's exact structure */}
      <div className="historia-content">

        <section className="historia-section">
          <h2>Origem e Propósito</h2>
          <p>
            O Banco Diamante nasceu de um projeto acadêmico com um objetivo claro: demonstrar que é possível
            construir um sistema bancário completo, seguro e funcional utilizando tecnologias modernas —
            Java, Spring Boot e React.
          </p>
          <p>
            Desde o início, o foco foi na qualidade técnica: persistência de dados confiável, senhas protegidas
            por criptografia BCrypt, validações em múltiplas camadas e uma experiência de usuário limpa e direta.
          </p>
        </section>

        <section className="historia-section">
          <h2>Nossa Jornada</h2>
          <div className="historia-timeline">
            {timelineItems.map((item, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-year">{item.year}</div>
                <div className="timeline-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="historia-section">
          <h2>O Que Nos Define</h2>
          <div className="highlights-grid">
            <div className="highlight-box">
              <h3>🔒 Segurança em Primeiro Lugar</h3>
              <p>Senhas nunca armazenadas em texto puro — utilizamos BCrypt, o padrão da indústria para hashing seguro.</p>
            </div>
            <div className="highlight-box">
              <h3>☕ Backend Sólido em Java</h3>
              <p>Spring Boot com JPA/Hibernate garante operações transacionais confiáveis. Nenhuma transferência fica pela metade.</p>
            </div>
            <div className="highlight-box">
              <h3>⚛️ Frontend Moderno em React</h3>
              <p>Interface responsiva e dinâmica que atualiza o saldo em tempo real sem recarregar a página.</p>
            </div>
            <div className="highlight-box">
              <h3>🗄️ Dados Persistentes</h3>
              <p>MySQL em produção e H2 file-based em desenvolvimento — seus dados nunca se perdem ao reiniciar o sistema.</p>
            </div>
            <div className="highlight-box">
              <h3>📊 Transparência Financeira</h3>
              <p>Cada operação gera um registro no extrato com tipo, valor, data, hora e informações da contraparte.</p>
            </div>
            <div className="highlight-box">
              <h3>🌐 Transferência por Chave</h3>
              <p>Transfira por número de conta, e-mail ou CPF — três formas de identificar o destinatário como nos bancos reais.</p>
            </div>
          </div>
        </section>

        <section className="quote-section">
          <blockquote>
            "A tecnologia é a ferramenta. A confiança é o produto. O Banco Diamante existe para construir as duas."
          </blockquote>
          <p>— Equipe Banco Diamante</p>
        </section>

        <section className="historia-section">
          <h2>Nossos Valores</h2>
          <p><strong>Integridade:</strong> Cada linha de código reflete nosso compromisso com operações honestas e transparentes.</p>
          <p><strong>Precisão:</strong> Utilizamos BigDecimal para todos os cálculos monetários, eliminando erros de arredondamento de ponto flutuante.</p>
          <p><strong>Responsabilidade:</strong> Transações atômicas garantem que o dinheiro nunca desapareça no meio de uma transferência.</p>
          <p><strong>Evolução:</strong> O sistema foi construído para crescer — novas funcionalidades podem ser adicionadas sem quebrar o que já existe.</p>
          <p><strong>Acessibilidade:</strong> Uma conta digital gratuita deve estar ao alcance de qualquer pessoa, independentemente de onde esteja.</p>
        </section>

        <section className="historia-section">
          <h2>Olhando para o Futuro</h2>
          <p>
            O Banco Diamante continua evoluindo. As próximas etapas incluem notificações de transações,
            relatórios financeiros mensais, limites de transferência configuráveis e integração com APIs
            de câmbio para operações internacionais.
          </p>
          <p>
            Cada nova funcionalidade é desenvolvida com o mesmo cuidado técnico e foco no usuário que
            marcou o início deste projeto — porque um bom banco digital não é construído de uma vez só,
            mas aprimorado continuamente.
          </p>
        </section>

      </div>
    </main>
  )
}
