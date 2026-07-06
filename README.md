# Banco Diamante — Sistema Bancário Digital

> Trabalho de Conclusão de Curso (TCC) — Sistema bancário digital desenvolvido com Java (Spring Boot) e React.

\---

## Sobre o Projeto / About the Project

**PT:**
O Banco Diamante é um sistema bancário digital desenvolvido como Trabalho de Conclusão de Curso. O sistema permite operações bancárias como cadastro e login de usuários com senha criptografada (BCrypt), depósito, saque, transferência entre contas (por número de conta, e-mail ou CPF), extrato detalhado de transações, simulador de empréstimos com juros simples e compostos (Tabela Price), e gerenciamento de perfil. O Backend foi desenvolvido em Java com Spring Boot, JPA/Hibernate e MySQL. O Frontend foi desenvolvido em React com Vite.

**EN:**
Diamante Bank is a digital banking system developed as a final course project (TCC). The system supports user registration and login with encrypted passwords (BCrypt), deposits, withdrawals, account transfers (by account number, email or CPF), detailed transaction history, a loan simulator with simple and compound interest (Price Table), and profile management. The Backend was built with Java and Spring Boot/JPA/Hibernate/MySQL. The Frontend was built with React and Vite.

\---

## Contribuições / Contributions

> \*\*PT:\*\* As contribuições abaixo refletem o que cada membro realizou efetivamente no projeto.
> \*\*EN:\*\* The contributions below reflect what each member actually did in the project.

\---

### \[@glauber-codes] — Desenvolvimento Principal / Lead Developer

**PT-BR:**

* Desenvolvimento completo do Backend em Java (Spring Boot, JPA/Hibernate, BCrypt, MySQL/H2)
* Implementação de todos os Endpoints REST: cadastro, login, depósito, saque, transferência, extrato, simulador de empréstimos, configurações de perfil
* Integração completa do Backend com o Frontend React
* Desenvolvimento e refatoração do Frontend React: páginas Home, Login, Dashboard, Empréstimo, Sobre, História, Galeria, Parceiros, Comentários
* Adaptação de todo o conteúdo textual do site de livraria para sistema bancário
* Filtragem, organização e curadoria de todas as imagens da Galeria e dos Parceiros
* Processamento das imagens do logo e ícone: recorte, remoção de fundo, conversão para PNG/SVG
* Redação completa do texto do TCC (partes de Java e React)
* Implementação das ideias de design sugeridas por outro integrante
* Correção de bugs, refatoração de código e manutenção geral do projeto

**EN:**

* Full Backend development in Java (Spring Boot, JPA/Hibernate, BCrypt, MySQL/H2)
* All REST endpoints: registration, login, deposit, withdrawal, transfer, statement, loan simulator, profile settings
* Full Backend-Frontend integration
* Frontend development and refactoring: Home, Login, Dashboard, Loan Simulator, About, History, Gallery, Partners, Comments pages
* Adapted all text content from bookstore theme to banking system
* Filtered, organized and curated all Gallery and Partners images
* Processed logo and icon images: cropping, background removal, PNG/SVG conversion
* Wrote the full TCC document text (Java and React sections)
* Implemented design ideas suggested by another team member
* Bug fixes, code refactoring and general project maintenance

\---

### \[Bryan] — Design e Frontend Base / Base Frontend Design

**PT-BR:**

* Adaptou o design do projeto Livraria para um visual de sistema bancário, servindo como base para o Frontend final
* Contribuiu com a estrutura visual inicial das páginas e com o sistema de estilos CSS

**EN:**

* Adapted the bookstore project design toward a banking system visual, serving as the base for the final Frontend
* Contributed to the initial visual structure of pages and the CSS styling system

\---

### \[Guilherme] — Identidade Visual / Visual Identity

**PT-BR:**

* Criou o logotipo e o ícone do Banco Diamante
* Contribuiu com algumas imagens para a seção Galeria

**EN:**

* Created the Banco Diamante logo and icon
* Contributed some images to the Gallery section

\---

### \[Anderson] — Pesquisa de Imagens / Image Research

**PT-BR:**

* Pesquisou e coletou imagens para a seção Galeria
* A partir das grande quantidade de imagens de logos que ele coletou, decidimos criar uma seção para os parceiros

**EN:**

* Researched and collected images for the Gallery and Partners sections
* Based on the large number of logo images he collected, we decided to create a Partnership section.

\---

### \[Aldenice] — Sugestões de Design / Design Suggestions

**PT-BR:**

* Coletou capturas de tela de sites de referência e sugeriu ideias visuais para o projeto
* Adicionou texto à seção de Comentários do site
* As ideias sugeridas foram selecionadas e implementadas posteriormente

**EN:**

* Collected screenshots from reference websites and suggested visual ideas for the project
* Added text to the Comments section of the site
* Suggested ideas were selected and implemented subsequently

\---

### \[Artem e Laís] — Participação / Participation

**PT-BR:**

* Participaram do planejamento e acompanhamento do desenvolvimento do projeto dentro das limitações de tempo e recursos disponíveis

**EN:**

* Participated in the planning and follow-up of the project development within their available time and resource constraints

\---

## Uso e Autoria / Usage and Authorship

**PT-BR:**
Este projeto foi desenvolvido como trabalho acadêmico (TCC) e a maior parte do desenvolvimento técnico foi realizada por um único integrante da equipe.

* **Permitido:** Usar como referência de estudo, com devida atribuição à toda equipe 
* **Permitido:** Adicionar ao portfólio pessoal no GitHub, desde que as contribuições individuais sejam representadas com honestidade
* **Não permitido:** Apresentar o projeto como trabalho individual sem reconhecer os demais integrantes
* **Não permitido:** Uso comercial sem autorização
* **Não permitido:** Reatribuir a autoria do código principal a quem não o desenvolveu

O histórico de commits deste repositório serve como registro oficial das contribuições realizadas.

**EN:**
This project was developed as an academic assignment (TCC) and the majority of technical development was carried out by a single team member.

* **Allowed:** Use as a study reference, with proper credit to the whole team
* **Allowed:** Add to personal GitHub portfolio, as long as individual contributions are represented honestly
* **Not allowed:** Presenting the project as individual work without acknowledging other contributors
* **Not allowed:** Commercial use without authorization
* **Not allowed:** Reassigning authorship of the main codebase to someone who did not develop it



The commit history of this repository serves as the official record of contributions made.

\---

## Tecnologias / Technologies

|Camada / Layer|Tecnologia / Technology|
|-|-|
|Linguagem Backend|Java 21|
|Framework Backend|Spring Boot 3.3|
|Persistência|Spring Data JPA / Hibernate|
|Segurança|Spring Security Crypto (BCrypt)|
|Banco de Dados (Produção)|MySQL|
|Banco de Dados (Desenvolvimento)|H2 (file-based)|
|Gerenciador de Build Backend|Maven|
|Linguagem Frontend|JavaScript (ES Modules / JSX)|
|Framework Frontend|React 18|
|Build Tool Frontend|Vite|
|Runtime Frontend|Node.js|
|Comunicação|REST API / HTTP / JSON|

\---

## Como Executar / How to Run

### Backend

```bash
# Com MySQL configurado (application.properties — descomentar bloco MySQL)
cd backend/SistemaBancario
mvn spring-boot:run

# Com H2 (desenvolvimento, sem MySQL instalado)
# Manter o bloco H2 ativo no application.properties
mvn spring-boot:run
```

### Frontend

```bash
cd frontend/Livraria
npm install
npm run dev
```

O Frontend estará disponível em `http://localhost:5173` e o Backend em `http://localhost:8080`.

\---

## Estrutura do Projeto / Project Structure

```
TCC\_Java\_e\_React/
├── backend/
│   └── SistemaBancario/
│       ├── src/main/java/com/bancodiamante/
│       │   ├── Aplicacao.java
│       │   ├── Usuario.java / UsuarioController.java / UsuarioRepository.java
│       │   ├── BancoController.java
│       │   ├── Transacao.java / TransacaoRepository.java
│       │   ├── EmprestimoController.java
│       │   └── GlobalExceptionHandler.java
│       └── src/main/resources/
│           └── application.properties
└── frontend/
    └── Livraria/
        └── src/
            ├── pages/  (Home, Login, Sobre, Historia, Galeria, Parceiros, Comentarios)
            ├── components/  (Dashboard, Emprestimo)
            └── services/  (usuarioService, bancoService, emprestimoService)
```

