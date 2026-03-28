import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import './Quote.css'

export default function Quote() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    material: '',
    description: '',
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const scrollVar = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  }

  return (
    <section id="orcamento" className="quote section alt-bg">
      <div className="container">
        <div className="quote__wrapper">
          
          <motion.div 
            className="quote__info"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={scrollVar}
          >
            <span className="section-label">O Próximo Passo</span>
            <h2 className="section-title quote__title">
              Inicie o seu<br/><strong>projeto agora</strong>
            </h2>
            <div className="quote__divider" />
            <p className="quote__text">
              Cada projeto que assumimos é executado com precisão e dedicação total. 
              Preencha os detalhes e nossa equipe de especialistas retornará com 
              o melhor direcionamento técnico e comercial.
            </p>

            <div className="quote__features">
              <div className="quote__feature">
                <div className="quote__feature-line" />
                <div>
                  <strong>Atendimento Especializado</strong>
                  <span>Assessoria completa do projeto à execução.</span>
                </div>
              </div>
              <div className="quote__feature">
                <div className="quote__feature-line" />
                <div>
                  <strong>Garantia de Entrega</strong>
                  <span>Rigor absoluto nos prazos estabelecidos.</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="quote__form-wrapper"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={scrollVar}
          >
            {submitted ? (
              <div className="quote__success">
                <div className="quote__success-icon">
                  <Check size={48} strokeWidth={1} />
                </div>
                <h3>Solicitação Registrada</h3>
                <p>
                  Sua requisição foi recebida por nossa equipe técnica. 
                  Entraremos em contato em até 24 maravilhosas horas.
                </p>
                <button
                  className="btn btn-outline"
                  onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', email: '', material: '', description: '' }) }}
                >
                  Novo Orçamento
                </button>
              </div>
            ) : (
              <form className="quote__form" onSubmit={handleSubmit}>
                <div className="quote__field">
                  <input
                    id="quote-name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Seu nome completo"
                    required
                  />
                  <label htmlFor="quote-name">Seu nome completo</label>
                </div>

                <div className="quote__field-row">
                  <div className="quote__field">
                    <input
                      id="quote-phone"
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Telefone / WhatsApp"
                      required
                    />
                    <label htmlFor="quote-phone">Telefone / WhatsApp</label>
                  </div>
                  <div className="quote__field">
                    <input
                      id="quote-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="E-mail"
                      required
                    />
                    <label htmlFor="quote-email">E-mail</label>
                  </div>
                </div>

                <div className="quote__field">
                  <select
                    id="quote-material"
                    name="material"
                    value={form.material}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>Selecione a matéria-prima desejada (Opcional)</option>
                    <option value="granito">Granito (Nacional ou Importado)</option>
                    <option value="marmore">Mármore Clássico</option>
                    <option value="quartzo">Superfícies de Quartzo</option>
                    <option value="outro">Ainda não defini</option>
                  </select>
                </div>

                <div className="quote__field">
                  <textarea
                    id="quote-description"
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Conte-nos sobre a visão do seu projeto (dimensões, tipo de ambiente...)"
                    rows="2"
                    required
                  />
                  <label htmlFor="quote-description">Conte-nos sobre a visão do seu projeto</label>
                </div>

                <button type="submit" className="btn btn-primary quote__submit">
                  Enviar Solicitação
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
