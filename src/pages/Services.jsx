import { motion } from 'framer-motion'
import { Container, Section, SectionTitle, Card, Button } from '../components/Common'
import { ServicesSection } from '../components/Services'
import { staggerContainer, staggerItem } from '../utils/animations'
import { services } from '../utils/data'
import { CheckCircle, ArrowRight } from 'lucide-react'

export default function Services() {
  return (
    <>
      {/* Hero */}
      <Section className="pt-32">
        <Container>
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="max-w-3xl mx-auto text-center"
          >
            <motion.h1 variants={staggerItem} className="text-6xl font-bold mb-6 gradient-text">
              Our Services
            </motion.h1>
            <motion.p variants={staggerItem} className="text-xl text-gray-300">
              Comprehensive technology solutions tailored to your business needs
            </motion.p>
          </motion.div>
        </Container>
      </Section>

      {/* Services Grid */}
      <ServicesSection services={services} />

      {/* Detailed Services */}
      {services.map((service, idx) => (
        <Section
          key={service.id}
          className={idx % 2 === 0 ? 'bg-gradient-to-b from-neon-blue/5 to-transparent' : ''}
        >
          <Container>
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${idx % 2 === 1 ? 'lg:grid-cols-2-reverse' : ''}`}>
              <motion.div
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className={`glass rounded-2xl p-8 h-80 flex items-center justify-center bg-gradient-to-br from-neon-blue/10 to-neon-cyan/10`}>
                  <span className="text-6xl">🔧</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: idx % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="text-4xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                  {service.description}
                </p>
                <div className="space-y-3 mb-8">
                  {[
                    'Cutting-edge technology',
                    'Expert team',
                    'Proven track record',
                    'Scalable solutions'
                  ].map((benefit, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle className="text-neon-blue flex-shrink-0" size={20} />
                      <span className="text-gray-300">{benefit}</span>
                    </div>
                  ))}
                </div>
                <Button variant="primary">
                  Learn More
                  <ArrowRight size={18} />
                </Button>
              </motion.div>
            </div>
          </Container>
        </Section>
      ))}

      {/* CTA */}
      <Section className="bg-gradient-to-br from-neon-blue/20 to-neon-cyan/20 border-y border-white/10">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-4xl font-bold mb-6 gradient-text">
              Which service can we help you with?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Get in touch with our team to discuss your project needs
            </p>
            <Button size="lg" variant="primary">
              Schedule a Consultation
            </Button>
          </motion.div>
        </Container>
      </Section>
    </>
  )
}
