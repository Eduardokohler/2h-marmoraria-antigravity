import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import './Footer.css'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-mark">2H</span>
              <span className="footer__logo-word">Marmoraria</span>
            </div>
            <p className="footer__desc">
              Arquitetura em pedra natural. Especialistas na concepção e execução de projetos de alto impacto.
            </p>
          </div>

          <div className="footer__navs">
            <div className="footer__links">
              <h4 className="footer__heading">Navegação</h4>
              <ul>
                <li><a href="#inicio">Studio</a></li>
                <li><a href="#sobre">Nossa Essência</a></li>
                <li><a href="#portfolio">Projetos</a></li>
                <li><a href="#materiais">Matéria-Prima</a></li>
              </ul>
            </div>

            <div className="footer__links">
              <h4 className="footer__heading">Contato</h4>
              <ul>
                <li><a href="tel:+5500000000000">(00) 0000-0000</a></li>
                <li><a href="mailto:contato@2hmarmoraria.com">contato@2hmarmoraria.com</a></li>
                <li><a href="https://wa.me/5500000000000">WhatsApp <ArrowUpRight size={10} /></a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © {new Date().getFullYear()} 2H Marmoraria. Todos os direitos reservados.
          </p>
          <button className="footer__back-top" onClick={scrollToTop} aria-label="Voltar ao topo">
            TOPO
          </button>
        </div>
      </div>
    </footer>
  )
}
