import { motion } from 'framer-motion'
import './Materials.css'

const materials = [
  {
    id: 'granito',
    name: 'Granito',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80',
    description: 'A expressão máxima de resistência e durabilidade. O granito é forjado pela natureza e lapidado para conferir sofisticação incontestável a bancadas, pisos e grandes formatos arquitetônicos.',
    benefits: [
      'Alta resistência a impactos e altas temperaturas',
      'Manutenibilidade excepcional',
      'Ideal para cozinhas e ambientes externos',
    ],
  },
  {
    id: 'marmore',
    name: 'Mármore',
    image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80',
    description: 'Símbolo absoluto do luxo. O mármore transforma qualquer ambiente em uma galeria de arte privada, exibindo veios únicos, texturas incomparáveis e um acabamento visceralmente elegante.',
    benefits: [
      'Beleza orgânica e exclusividade (veios únicos)',
      'Luminosidade natural e polimento premium',
      'Perfeito para banheiros, lavabos e lareiras',
    ],
  },
  {
    id: 'quartzo',
    name: 'Quartzo',
    image: 'https://images.unsplash.com/photo-1600566752229-250ed79470f8?w=800&q=80',
    description: 'Engenharia aplicada à estética. O quartzo une a beleza da pedra natural à consistência tecnológica, oferecendo superfícies incrivelmente uniformes e projetadas para o futuro do design.',
    benefits: [
      'Superfície não porosa, hipercristalina e antibacteriana',
      'Uniformidade absoluta de padrões e paletas',
      'Proteção contra manchas severas (vinhos, óleos)',
    ],
  },
]

export default function Materials() {
  const containerVars = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  }

  const itemVars = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  }

  return (
    <section id="materiais" className="materials section">
      <div className="container">
        <motion.div 
          className="section-header center materials__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-label">A Matéria-Prima</span>
          <h2 className="section-title">Acervo de <strong>Excelência</strong></h2>
        </motion.div>

        <div className="materials__list">
          {materials.map((mat, i) => (
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVars}
              key={mat.id}
              className={`materials__item ${i % 2 !== 0 ? 'materials__item--reverse' : ''}`}
            >
              <motion.div variants={itemVars} className="materials__item-image">
                <img src={mat.image} alt={mat.name} />
              </motion.div>
              
              <div className="materials__item-content">
                <motion.span variants={itemVars} className="materials__item-tag">Material {String(i + 1).padStart(2, '0')}</motion.span>
                <motion.h3 variants={itemVars} className="materials__item-title">{mat.name}</motion.h3>
                <motion.div variants={itemVars} className="materials__divider" />
                <motion.p variants={itemVars} className="materials__item-desc">{mat.description}</motion.p>
                
                <motion.ul variants={itemVars} className="materials__item-benefits">
                  {mat.benefits.map((b, j) => (
                    <li key={j} className="materials__item-benefit">
                      <span className="materials__bullet"></span>
                      {b}
                    </li>
                  ))}
                </motion.ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
