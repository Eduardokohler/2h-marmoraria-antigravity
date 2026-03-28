import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Portfolio.css'

const categories = ['Todos', 'Cozinhas', 'Banheiros', 'Áreas Externas', 'Salas']

const projects = [
  {
    id: 1,
    title: 'Bancada Carrara',
    category: 'Cozinhas',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80',
  },
  {
    id: 2,
    title: 'Lavabo Nero Marquina',
    category: 'Banheiros',
    image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&q=80',
  },
  {
    id: 3,
    title: 'Piso Granito Natural',
    category: 'Áreas Externas',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80',
  },
  {
    id: 4,
    title: 'Ilha Gourmet',
    category: 'Cozinhas',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
  },
  {
    id: 5,
    title: 'Box Revestido',
    category: 'Banheiros',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80',
  },
  {
    id: 6,
    title: 'Sala de Estar',
    category: 'Salas',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&q=80',
  },
]

export default function Portfolio() {
  const [active, setActive] = useState('Todos')

  const filtered = active === 'Todos'
    ? projects
    : projects.filter(p => p.category === active)

  return (
    <section id="portfolio" className="portfolio section alt-bg">
      <div className="container">
        <motion.div 
          className="section-header center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-label">Obras e Projetos</span>
          <h2 className="section-title">Portfólio <strong>Selecione</strong></h2>
          <p className="section-subtitle">
            Cura criteriosa de ambientes finalizados. A prova material da 
            nossa dedicação à perfeição e ao rigor estético.
          </p>
        </motion.div>

        <div className="portfolio__filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`portfolio__filter ${active === cat ? 'active' : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="portfolio__grid">
          <AnimatePresence>
            {filtered.map(project => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={project.id} 
                className="portfolio__card"
              >
                <img src={project.image} alt={project.title} className="portfolio__img" />
                <div className="portfolio__overlay">
                  <div className="portfolio__info">
                    <span className="portfolio__category">{project.category}</span>
                    <h3 className="portfolio__title">{project.title}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
