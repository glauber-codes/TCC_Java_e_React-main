import '../../index.css'
import './Sobre.css'

export default function Sobre() {
  const values = [
    { icon: '💎', title: 'Confiança',      description: 'Construímos relações duradouras com nossos clientes baseadas em transparência e honestidade.' },
    { icon: '🔒', title: 'Segurança',      description: 'Seus dados e seu dinheiro protegidos com as mais avançadas tecnologias de criptografia.' },
    { icon: '⚡', title: 'Agilidade',      description: 'Operações bancárias resolvidas em segundos, sem filas e sem burocracia.' },
    { icon: '🌍', title: 'Acessibilidade', description: 'Acreditamos que serviços financeiros de qualidade devem estar ao alcance de todos.' },
    { icon: '✨', title: 'Inovação',        description: 'Combinamos tecnologia moderna com experiência bancária para oferecer o melhor serviço.' },
    { icon: '👥', title: 'Comunidade',     description: 'Apoiamos o crescimento financeiro de cada cliente e da comunidade ao redor.' },
  ]

  const team = [
    { name: 'Ana Oliveira',  role: 'Diretora Executiva',      avatar: '💼', description: 'Com 15 anos de experiência no setor financeiro, Ana lidera nossa visão de democratizar o acesso bancário.' },
    { name: 'Carlos Mendes', role: 'Diretor de Tecnologia',   avatar: '💻', description: 'Especialista em segurança digital, Carlos garante que nossas plataformas sejam sempre confiáveis e modernas.' },
    { name: 'Mariana Costa', role: 'Gerente de Operações',    avatar: '📊', description: 'Mariana coordena todas as operações bancárias, assegurando eficiência e conformidade regulatória.' },
    { name: 'Rafael Santos', role: 'Especialista em Crédito', avatar: '🏦', description: 'Rafael desenvolve nossas soluções de crédito e empréstimo, pensando sempre no melhor para o cliente.' },
  ]

  return (
    <main className="sobre-main">

      {/* Hero Section — sample's exact structure */}
      <section className="sobre-hero">
        <h1>Sobre o Banco Diamante</h1>
        <p>Um banco digital criado para simplificar sua vida financeira com segurança, agilidade e transparência</p>
      </section>

      {/* Content Section — sample's exact structure */}
      <div className="sobre-content">

        <section className="sobre-section">
          <h2>Quem Somos</h2>
          <p>
            O Banco Diamante nasceu da convicção de que serviços bancários modernos devem ser simples, seguros
            e acessíveis a todos. Somos um banco digital comprometido com a experiência do cliente em cada etapa
            da jornada financeira.
          </p>
          <p>
            Nossa plataforma oferece conta digital gratuita, transferências instantâneas, depósitos, saques e
            simulações de crédito — tudo gerenciado por um sistema integrado com tecnologia Java e interface
            React moderna.
          </p>
        </section>

        <section className="sobre-section">
          <h2>Nossa Missão e Visão</h2>
          <h3>Missão</h3>
          <p>
            Democratizar o acesso a serviços bancários de qualidade, oferecendo uma plataforma segura, ágil e
            transparente que coloca o cliente no centro de cada decisão.
          </p>
          <h3>Visão</h3>
          <p>
            Ser a referência em bancos digitais pelo compromisso com a inovação tecnológica e pela construção
            de relações de confiança duradouras com nossos clientes e comunidades.
          </p>
        </section>

        <section className="sobre-section">
          <h2>Nossos Valores</h2>
          <div className="values-grid">
            {values.map((value, idx) => (
              <div key={idx} className="value-card">
                <span className="value-icon">{value.icon}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="services-highlight">
          <h3>Serviços Disponíveis</h3>
          <div className="services-list">
            <div className="service-item">💳 Conta Digital Grátis</div>
            <div className="service-item">🔄 Transferências</div>
            <div className="service-item">💰 Depósitos e Saques</div>
            <div className="service-item">📊 Simulador de Crédito</div>
            <div className="service-item">📋 Extrato Detalhado</div>
            <div className="service-item">👤 Gestão de Perfil</div>
          </div>
        </section>


        <section className="sobre-section">
          <h2>Por Que Escolher o Banco Diamante</h2>
          <p><strong>Segurança de Ponta:</strong> Senhas protegidas com BCrypt, o padrão da indústria para criptografia de senhas. Nenhuma senha é armazenada em texto puro.</p>
          <p><strong>Tecnologia Moderna:</strong> Backend em Java com Spring Boot e frontend em React, garantindo performance, confiabilidade e manutenção simplificada.</p>
          <p><strong>Transparência Total:</strong> Cada operação fica registrada no seu extrato com data, hora e informações completas da transação.</p>
          <p><strong>Sem Taxas Ocultas:</strong> Nossa conta digital é gratuita. Tudo o que você paga é visível antes de confirmar qualquer operação.</p>
          <p><strong>Disponível 24h:</strong> Nossa plataforma digital funciona a qualquer hora, sem depender de horário bancário tradicional.</p>
        </section>

        <section className="contact-section">
          <h3>Entre em Contato</h3>
          <p>Tem dúvidas ou precisa de suporte? Nossa equipe está pronta para ajudar.</p>
          <div className="contact-info">
            <div className="contact-item">
              <strong>📍 Sede</strong>
              <p>Av. Financeira, 1000<br />São Paulo, SP, Brasil</p>
            </div>
            <div className="contact-item">
              <strong>📞 Central</strong>
              <p>0800 700 DIAMANTE<br />Segunda a Sábado, 8h–20h</p>
            </div>
            <div className="contact-item">
              <strong>💌 E-mail</strong>
              <p>contato@bancodiamante.com.br<br />suporte@bancodiamante.com.br</p>
            </div>
          </div>
        </section>

      </div>
    </main>
  )
}
