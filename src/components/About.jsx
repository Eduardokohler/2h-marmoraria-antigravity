import { motion } from 'framer-motion'
import { Target, Eye, Shield, Leaf, Star, Sparkles } from 'lucide-react'
import './About.css'

const values = [
  { icon: Sparkles, title: 'Excelência', desc: 'Acabamento minucioso em pedra natural.' },
  { icon: Shield, title: 'Transparência', desc: 'Relações pautadas na ética e respeito.' },
  { icon: Leaf, title: 'Sustentabilidade', desc: 'Processos conscientes e responsáveis.' },
  { icon: Star, title: 'Exclusividade', desc: 'Projetos únicos para cada ambiente.' },
]

export default function About() {
  const scrollVar = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  }

  return (
    <section id="sobre" className="about section">
      <div className="container">
        
        <div className="about__grid">
          
          <motion.div 
            className="about__content"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={scrollVar}
          >
            <span className="section-label">A Empresa</span>
            <h2 className="section-title">
              Nossa história é <strong>esculpida na pedra.</strong>
            </h2>
            <div className="about__divider" />

            <div className="about__text-group">
              <p className="about__text">
                Desde 2020, a 2H Marmoraria se consolidou como uma referência 
                no segmento de pedras naturais. Nossa essência é a transformação da matéria bruta 
                em superfícies de luxo e durabilidade incomparáveis.
              </p>
              <p className="about__text">
                Com maquinário de última geração e artesãos experientes, garantimos 
                precisão milimétrica. Nossa curadoria de materiais garante apenas as pedras 
                mais exclusivas para o seu projeto, do clássico ao moderno.
              </p>
            </div>

            <div className="about__mv">
              <div className="about__mv-item">
                <Target size={20} strokeWidth={1.5} className="about__mv-icon" />
                <div>
                  <h4>Missão</h4>
                  <p>Elevar o padrão de excelência no design de interiores através de superfícies premium e atendimento impecável.</p>
                </div>
              </div>
              <div className="about__mv-item">
                <Eye size={20} strokeWidth={1.5} className="about__mv-icon" />
                <div>
                  <h4>Visão</h4>
                  <p>Ser a marmoraria de alto luxo mais cobiçada e respeitada por profissionais de arquitetura do país.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="about__image-wrapper"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              src="https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800&q=80"
              alt="Superfície de mármore e detalhes arquitetônicos"
              className="about__image"
            />
            <div className="about__experience">
              <span className="about__exp-number">05</span>
              <span className="about__exp-text">anos de<br/>excelência</span>
            </div>
          </motion.div>

        </div>

        {/* Values list instead of blocky cards */}
        <motion.div 
          className="about__values"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
          }}
        >
          {values.map((v, i) => (
            <motion.div key={i} className="about__value-item" variants={scrollVar}>
              <v.icon size={24} strokeWidth={1} className="about__value-icon" />
              <div className="about__value-content">
                <h5>{v.title}</h5>
                <p>{v.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
