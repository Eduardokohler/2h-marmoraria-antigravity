import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import './Header.css'

const navLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Materiais', href: '#materiais' },
  { label: 'Contato', href: '#contato' },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('inicio')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40)

      const sections = navLinks.map(l => l.href.slice(1))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 120) {
            setActiveSection(sections[i])
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setIsMobileOpen(false)
    const el = document.querySelector(href)
    if (el) {
      const offset = 80
      const y = el.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  return (
    <>
      <header className={`header ${isScrolled ? 'header--scrolled' : ''}`}>
        <div className="header__inner container">
          {/* Brand */}
          <a href="#inicio" className="header__brand" onClick={(e) => handleNavClick(e, '#inicio')}>
            <span className="header__logo">2H</span>
            <span className="header__logo-text">Marmoraria</span>
          </a>

          {/* Desktop Nav */}
          <nav className="header__nav-desktop">
            <ul className="header__nav-list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`header__nav-link ${activeSection === link.href.slice(1) ? 'active' : ''}`}
                    onClick={(e) => handleNavClick(e, link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Actions */}
          <div className="header__actions">
            <a href="#orcamento" className="header__cta" onClick={(e) => handleNavClick(e, '#orcamento')}>
              solicitar orçamento
            </a>
            <button
              className="header__toggle"
              onClick={() => setIsMobileOpen(true)}
              aria-label="Menu"
            >
              <Menu size={20} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            className="header__mobile-menu"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="header__mobile-header">
              <span className="header__logo-text" style={{ color: 'var(--color-dark)' }}>2H</span>
              <button onClick={() => setIsMobileOpen(false)} className="header__mobile-close">
                <X size={24} strokeWidth={1} />
              </button>
            </div>
            <nav className="header__mobile-nav">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  className="header__mobile-link"
                  onClick={(e) => handleNavClick(e, link.href)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 + 0.2 }}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
            <div className="header__mobile-footer">
              <a href="#orcamento" className="btn btn-primary" onClick={(e) => handleNavClick(e, '#orcamento')} style={{ width: '100%' }}>
                Orçamento
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
