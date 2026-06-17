import { motion } from 'framer-motion'
import { ArrowRight, Zap } from 'lucide-react'
import { Card, Container, Section, SectionTitle, Grid } from './Common'
import { staggerContainer, staggerItem } from '../utils/animations'
import * as Icons from 'lucide-react'

export const ServicesSection = ({ services }) => {
  return (
    <Section id="services">
      <Container>
        <SectionTitle
          title="Our Services"
          subtitle="Comprehensive technology solutions designed for modern businesses"
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {services.map((service, idx) => {
            const IconComponent = Icons[service.icon]

            return (
              <motion.div key={service.id} variants={staggerItem}>
                <Card className="h-full group cursor-pointer hover:border-neon-blue/50">
                  <div className="mb-4 w-12 h-12 rounded-lg bg-gradient-to-br from-neon-blue/20 to-neon-cyan/20 flex items-center justify-center group-hover:from-neon-blue/40 group-hover:to-neon-cyan/40 transition-all duration-300">
                    {IconComponent && (
                      <IconComponent className="text-neon-blue" size={24} />
                    )}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                  <p className="text-gray-400 mb-4">{service.description}</p>
                  <div className="flex items-center gap-2 text-neon-blue group-hover:gap-3 transition-all duration-300">
                    <span className="text-sm font-semibold">Learn More</span>
                    <ArrowRight size={16} />
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>
      </Container>
    </Section>
  )
}

export const ServiceCard = ({ icon: Icon, title, description, features }) => {
  return (
    <Card className="group">
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-neon-blue/20 to-neon-cyan/20 flex items-center justify-center group-hover:from-neon-blue/40 group-hover:to-neon-cyan/40 transition-all duration-300">
          <Icon className="text-neon-blue" size={24} />
        </div>
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-400 mb-4">{description}</p>
      {features && (
        <ul className="space-y-2">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-center gap-2 text-sm text-gray-300">
              <Zap size={14} className="text-neon-blue" />
              {feature}
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}
