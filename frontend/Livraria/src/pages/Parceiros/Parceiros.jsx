import '../../index.css'
import './Parceiros.css'

import p1  from '../../assets/Parceiros/12b007847471934d7ba34e4d5ad637a1.jpg'
import p2  from '../../assets/Parceiros/24a82e80ef207fa6239aa4b8bb809429.jpg'
import p3  from '../../assets/Parceiros/2a54af0366be9177d4c7eb8828778fc7.jpg'
import p4  from '../../assets/Parceiros/2ba6648ff23cdd2e8afb62fd16348bf4.jpg'
import p5  from '../../assets/Parceiros/3ddefbe2accd71570a1ea507c18ea4fa.jpg'
import p6  from '../../assets/Parceiros/413d021cb66376352587b03be440718d.jpg'
import p7  from '../../assets/Parceiros/4889af6552c9e02701aa22f1bbd2d484.jpg'
import p8  from '../../assets/Parceiros/66d4903047793b69cdf6b3011c611286.jpg'
import p9  from '../../assets/Parceiros/6a3b9e0283bc1b387954534244c77079.jpg'
import p10 from '../../assets/Parceiros/910ce71ee152ffc2cf7fba90f61311c8.jpg'
import p11 from '../../assets/Parceiros/a194492a91b60db312ab205276a7c85e.jpg'
import p12 from '../../assets/Parceiros/c79748db9ce6e04c9157d46d0d456c76.jpg'
import p13 from '../../assets/Parceiros/ca559565e03793865cef2992a40b88f3.jpg'
import p14 from '../../assets/Parceiros/cbb85690ec293d597d24933e22ff8903.jpg'
import p15 from '../../assets/Parceiros/ce8b3e5c1e5eab719b0b8a5e0291b4c3.jpg'
import p16 from '../../assets/Parceiros/cf2f6449261859fe2e5516b7eec3a533.jpg'
import p17 from '../../assets/Parceiros/d54c625e9a2046b12b727cc8e40bda38.jpg'
import p18 from '../../assets/Parceiros/f12d41219eb8f7250c8b0fe9ebcedc84.jpg'
import p19 from '../../assets/Parceiros/f68860d01bc26dd4b11a91f63961ea0b.jpg'

const parceiros = [p1,p2,p3,p4,p5,p6,p7,p8,p9,p10,p11,p12,p13,p14,p15,p16,p17,p18,p19]

export default function Parceiros() {
  return (
    <main className="sobre-main">

      {/* Hero — same structure as Sobre/Historia */}
      <section className="sobre-hero">
        <h1>Nossos Parceiros</h1>
        <p>Empresas e instituições que confiam e colaboram com o Banco Diamante</p>
      </section>

      <div className="sobre-content">

        <section className="sobre-section">
          <h2>Quem Caminha Conosco</h2>
          <p>
            O Banco Diamante acredita que parcerias sólidas são a base de um ecossistema financeiro
            saudável. Trabalhamos com empresas que compartilham nossos valores de transparência,
            inovação e compromisso com o cliente.
          </p>
        </section>

        <div className="parceiros-grid">
          {parceiros.map((src, idx) => (
            <div key={idx} className="parceiro-card">
              <img
                src={src}
                alt={`Parceiro ${idx + 1} do Banco Diamante`}
                onError={(e) => { e.target.style.display = 'none' }}
              />
            </div>
          ))}
        </div>

        <section className="sobre-section" style={{ marginTop: '60px' }}>
          <h2>Torne-se um Parceiro</h2>
          <p>
            Sua empresa quer fazer parte da rede de parceiros do Banco Diamante? Entre em contato
            com nossa equipe comercial e descubra como podemos crescer juntos.
          </p>
          <p><strong>📧 parcerias@bancodiamante.com.br</strong></p>
        </section>

      </div>
    </main>
  )
}
