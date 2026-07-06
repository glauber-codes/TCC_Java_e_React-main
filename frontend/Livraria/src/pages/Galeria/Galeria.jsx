import '../../index.css'
import './Galeria.css'

// Images imported from src/assets/Galeria/
// Note: files with spaces/double extensions in their names may not load —
// rename those files to remove spaces if they appear broken.
import img1  from '../../assets/Galeria/4c4f72a1a50314312c9d33762fc54d3e.jpg'
import img2  from '../../assets/Galeria/7505f07666ecc836d0c979125ee832c1.jpg'
import img3  from '../../assets/Galeria/79c808df69eead037e7b1779694fc9c6.jpg'
import img4  from '../../assets/Galeria/874719e0498575530f7b6ae1a70f2ed1 (1).jpg'
import img5  from '../../assets/Galeria/b481ddd3-671d-41eb-a386-0b787f846ac5.jpg'
import img6  from '../../assets/Galeria/df473d76bd226e7df579937a8f9bbb89.jpg'
import img7  from '../../assets/Galeria/f0871fc66b8b82cbd93df8a2e983ab3c.jpg'
import img8  from '../../assets/Galeria/f90b0cb3-7199-4946-8088-089b88c2397d.jpg'
import img9  from '../../assets/Galeria/scvasdsfv.jpg'
import img10 from '../../assets/Galeria/08d645e6469a5cb975e2fb4d193312bc.jpg4r132.jpg'
import img11 from '../../assets/Galeria/32111ff394f849f27c6bdd03542366f4.jpg fv ef.jpg'
import img12 from '../../assets/Galeria/494a5e5fb89a4efea820e503b2bcc410.jpgjytjyt.jpg'
import img13 from '../../assets/Galeria/80f0feb3817b0684bcc797fcf8e511c5.jpgebn egfb.jpg'
import img14 from '../../assets/Galeria/b57e8666689735f7b484e31ba9c34c30.jpggf fvb.jpg'
import img15 from '../../assets/Galeria/e26b6575f8c3da1c902fd35e392fde77.jpgdsvdw.jpg'

const fotos = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13, img14, img15]

export default function Galeria() {
  return (
    <main className="sobre-main">

      {/* Hero — same structure as Sobre/Historia */}
      <section className="sobre-hero">
        <h1>Galeria</h1>
        <p>Conheça os espaços e momentos que fazem parte da história do Banco Diamante</p>
      </section>

      <div className="sobre-content">

        <section className="sobre-section">
          <h2>Nossa Galeria de Fotos</h2>
          <p>Registros dos nossos espaços, equipe e momentos marcantes ao longo da nossa trajetória.</p>
        </section>

        <div className="galeria-grid">
          {fotos.map((src, idx) => (
            <div key={idx} className="galeria-item">
              <img
                src={src}
                alt={`Foto ${idx + 1} da galeria do Banco Diamante`}
                onError={(e) => { e.target.style.display = 'none' }}
              />
            </div>
          ))}
        </div>

      </div>
    </main>
  )
}
