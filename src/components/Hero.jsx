import { motion } from 'framer-motion'
import { ArrowDownRight } from 'lucide-react'
import './Hero.css'

export default function Hero() {
  const handleClick = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) {
      const offset = 80
      const y = el.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  }

  return (
    <section id="inicio" className="hero">
      <div className="hero__bg">
        <img
          src="https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=1920&q=80"
          alt="Cozinha moderna alto padrão"
          className="hero__bg-img"
        />
        <div className="hero__bg-overlay" />
      </div>

      <div className="hero__content container">
        <motion.div 
          className="hero__text"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span variants={itemVariants} className="hero__badge">
            Precisão Milimétrica
          </motion.span>
          
          <motion.h1 variants={itemVariants} className="hero__title">
            O estado <br className="hero__breaker" /> da arte em <br />
            <strong>pedras naturais</strong>
          </motion.h1>
          
          <motion.p variants={itemVariants} className="hero__subtitle">
            Elevando a arquitetura de interiores com acabamentos excepcionais.
            A solidez do mármore, granito e quartzo lapidada para o seu projeto.
          </motion.p>
          
          <motion.div variants={itemVariants} className="hero__actions">
            <a
              href="#orcamento"
              className="btn btn-primary hero__btn"
              onClick={(e) => handleClick(e, '#orcamento')}
            >
              Iniciar Projeto
            </a>
            <a
              href="#portfolio"
              className="hero__link"
              onClick={(e) => handleClick(e, '#portfolio')}
            >
              Explorar Portfólio
              <ArrowDownRight size={16} />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
