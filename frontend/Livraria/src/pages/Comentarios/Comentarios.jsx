import '../../index.css'
import './Comentarios.css'

// -----------------------------------------------------------------------
// Para adicionar o comentário de cada membro: edite o array abaixo.
// Siga o modelo do objeto comentado, adicionando nome, papel, avatar e texto.
// -----------------------------------------------------------------------
const comentarios = [
  // {
  //   nome: 'Seu Nome',
  //   papel: 'Desenvolvedor Backend',
  //   avatar: '👨‍💻',
  //   comentario: 'Escreva aqui seu comentário sobre o projeto...'
  // },
]

const placeholders = [
  { nome: 'Glauber', papel: 'Desenvolvedor Fullstack, Desenvolvedor Java, Criador de APIs, Edições no Design, Desenvolvedor Frontend', avatar: '👤', comentario: 'Gostei do projeto, nele aprendi bastante coisas e tópicos diferentes. Gostaria de fazer mais edições no projeto, mas não há muito tempo disponível.' },
  { nome: 'Bryan', papel: 'Desenvolvedor Frontend, Criador de Idéias para a Estilização do Site', avatar: '👤', comentario: 'Espaço reservado para o comentário desta pessoa. Edite Comentarios.jsx para adicionar o texto real.' },
  { nome: 'Anderson', papel: 'Responsável por escolher imagens para a sessão de Galeria e para a sessão de Colaboradores', avatar: '👤', comentario: 'Espaço reservado para o comentário desta pessoa. Edite Comentarios.jsx para adicionar o texto real.' },
  { nome: 'Artem', papel: 'Co-autor do Projeto e Apoio Teórico', avatar: '👤', comentario: 'Espaço reservado para o comentário desta pessoa. Edite Comentarios.jsx para adicionar o texto real.' },
  { nome: 'Guilherme', papel: 'Criador da logo e do icone do site', avatar: '👤', comentario: 'Espaço reservado para o comentário desta pessoa. Edite Comentarios.jsx para adicionar o texto real.' },
  { nome: 'Laís', papel: 'Co-autora do Projeto e Apoio Teórico', avatar: '👤', comentario: 'Espaço reservado para o comentário desta pessoa. Edite Comentarios.jsx para adicionar o texto real.' },
  { nome: 'Aldenice', papel: 'Apoio Teórico e Sugestões de Idéias a seremm implementadas', avatar: '👤', comentario: 'Minha primeira experiência em participar em grupo desse TCC achei fantástico, foi muito legal pra mim aprender um pouco de backend e frontend com Java e React. Preciso praticar mais para programar de maneira eficaz.' }
]

const lista = comentarios.length > 0 ? comentarios : placeholders

export default function Comentarios() {
  return (
    <main className="sobre-main">

      {/* Hero — same CSS class as Sobre hero for design consistency */}
      <section className="sobre-hero">
        <h1>Comentários da Equipe</h1>
        <p>O que cada integrante tem a dizer sobre o desenvolvimento do Banco Diamante</p>
      </section>

      <div className="sobre-content">

        <section className="sobre-section">
          <h2>Nossa Experiência</h2>
          <p>
            O desenvolvimento do Banco Diamante foi uma jornada de aprendizado prático. Cada funcionalidade
            implementada — desde a autenticação segura com BCrypt até as transferências atômicas com
            <code> @Transactional</code> — representou um desafio real resolvido com tecnologia real.
          </p>
        </section>

        {/* Team grid — same CSS class as Sobre team grid for design consistency */}
        <div className="team-grid" style={{ marginBottom: '60px' }}>
          {lista.map((c, idx) => (
            <div key={idx} className="team-card">
              <div className="team-avatar">{c.avatar}</div>
              <h3>{c.nome}</h3>
              <p className="team-role">{c.papel}</p>
              <p>"{c.comentario}"</p>
            </div>
          ))}
        </div>

        <section className="sobre-section">
          <h2>Sobre o Projeto</h2>
          <p>
            Este sistema foi desenvolvido como Trabalho de Conclusão de Curso (TCC), com o objetivo de
            demonstrar a integração entre tecnologias de backend (Java, Spring Boot, JPA/Hibernate)
            e frontend (React, Vite, JavaScript) em um sistema bancário funcional.
          </p>
          <p>
            O projeto inclui: cadastro e autenticação com senha criptografada, operações bancárias completas
            (depósito, saque, transferência por conta/e-mail/CPF), histórico de transações, simulador de
            empréstimos com juros simples e compostos, e configurações de perfil seguras.
          </p>
        </section>

      </div>
    </main>
  )
}
