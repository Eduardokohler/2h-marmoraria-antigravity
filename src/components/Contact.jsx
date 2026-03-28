import { motion } from 'framer-motion'
import { Phone, MessageCircle, Mail, MapPin } from 'lucide-react'
import './Contact.css'

const contactInfo = [
  {
    icon: Phone,
    title: 'Voice',
    value: '(00) 0000-0000',
    link: 'tel:+5500000000000',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    value: '(00) 00000-0000',
    link: 'https://wa.me/5500000000000',
  },
  {
    icon: Mail,
    title: 'E-mail',
    value: 'contato@2hmarmoraria.com',
    link: 'mailto:contato@2hmarmoraria.com.br',
  },
  {
    icon: MapPin,
    title: 'Studio',
    value: 'São Paulo, SP - Av. Design, 100',
    link: '#',
  },
]

export default function Contact() {
  const scrollVar = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  }

  return (
    <section id="contato" className="contact section dark-bg">
      <div className="container">
        <motion.div 
          className="section-header center contact__header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={scrollVar}
        >
          <span className="section-label">Onde Estamos</span>
          <h2 className="section-title">Contate o <strong>Studio</strong></h2>
          <p className="section-subtitle">
            Agende uma visita e conheça nosso acervo de pedras naturais.
            Atendemos presencialmente apenas com hora marcada.
          </p>
        </motion.div>

        <motion.div 
          className="contact__grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
          }}
        >
          {contactInfo.map((info, i) => (
            <motion.a 
              variants={scrollVar}
              key={i} 
              href={info.link} 
              className="contact__card" 
              target={info.link.startsWith('http') ? '_blank' : undefined} 
              rel="noopener noreferrer"
            >
              <info.icon size={24} strokeWidth={1} className="contact__card-icon" />
              <div className="contact__card-content">
                <span className="contact__card-title">{info.title}</span>
                <span className="contact__card-value">{info.value}</span>
              </div>
            </motion.a>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
