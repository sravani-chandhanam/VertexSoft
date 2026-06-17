import { motion } from 'framer-motion'
import { Button, Container, Section, SectionTitle, Card } from '../components/Common'
import { staggerContainer, staggerItem } from '../utils/animations'
import { Zap, Users, Target, Lightbulb } from 'lucide-react'

export default function About() {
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
              About VertexSoft
            </motion.h1>
            <motion.p variants={staggerItem} className="text-xl text-gray-300 mb-8">
              We're a team of passionate technologists, designers, and innovators dedicated to engineering the future through cutting-edge technology solutions.
            </motion.p>
          </motion.div>
        </Container>
      </Section>

      {/* Our Story */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="glass rounded-3xl p-8 h-96 flex items-center justify-center bg-gradient-to-br from-neon-blue/10 to-neon-cyan/10">
                <p className="text-6xl">📖</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6">Our Story</h2>
              <p className="text-gray-300 text-lg mb-4 leading-relaxed">
                Founded in 2009, VertexSoft started with a simple vision: to help businesses thrive in the digital age through innovative technology solutions.
              </p>
              <p className="text-gray-300 text-lg mb-4 leading-relaxed">
                From our humble beginnings with a small team of five, we've grown into a powerhouse of over 150 talented professionals across the globe.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Today, we partner with Fortune 500 companies and ambitious startups alike, delivering transformative solutions that make a real difference.
              </p>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Values */}
      <Section className="bg-gradient-to-b from-transparent to-neon-blue/5 border-y border-white/10">
        <Container>
          <SectionTitle
            title="Our Core Values"
            subtitle="What drives us every single day"
          />

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              {
                icon: Zap,
                title: 'Innovation',
                description: 'We constantly push boundaries and explore new technologies'
              },
              {
                icon: Users,
                title: 'Collaboration',
                description: 'We believe in the power of teamwork and partnership'
              },
              {
                icon: Target,
                title: 'Excellence',
                description: 'We strive for perfection in every project we undertake'
              },
              {
                icon: Lightbulb,
                title: 'Integrity',
                description: 'We operate with transparency and honesty in all dealings'
              }
            ].map((value, idx) => {
              const Icon = value.icon
              return (
                <motion.div key={idx} variants={staggerItem}>
                  <Card>
                    <Icon className="text-neon-blue mb-4" size={32} />
                    <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                    <p className="text-gray-400">{value.description}</p>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>
        </Container>
      </Section>

      {/* Team */}
      <Section>
        <Container>
          <SectionTitle
            title="Our Team"
            subtitle="Meet the brilliant minds behind VertexSoft"
          />

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              { name: 'Sarah Anderson', role: 'CEO & Founder' },
              { name: 'Michael Chen', role: 'CTO' },
              { name: 'Emma Rodriguez', role: 'Design Lead' },
              { name: 'David Kumar', role: 'Engineering Lead' }
            ].map((member, idx) => (
              <motion.div key={idx} variants={staggerItem}>
                <Card className="text-center">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-neon-blue/20 to-neon-cyan/20 flex items-center justify-center">
                    <span className="text-4xl">👤</span>
                  </div>
                  <h3 className="text-lg font-bold mb-1">{member.name}</h3>
                  <p className="text-gray-400 text-sm">{member.role}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </Section>

      {/* Stats */}
      <Section className="bg-gradient-to-r from-neon-blue/5 to-neon-cyan/5 border-y border-white/10">
        <Container>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              { value: '15+', label: 'Years Experience' },
              { value: '500+', label: 'Projects Delivered' },
              { value: '150+', label: 'Team Members' },
              { value: '50+', label: 'Enterprise Clients' }
            ].map((stat, idx) => (
              <motion.div key={idx} variants={staggerItem} className="text-center">
                <p className="text-5xl font-bold gradient-text mb-2">{stat.value}</p>
                <p className="text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </Section>

      {/* CTA */}
      <Section>
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-4xl font-bold mb-6">Join Our Journey</h2>
            <p className="text-xl text-gray-300 mb-8">
              We're always looking for talented individuals to join our team and help us build the future.
            </p>
            <Button size="lg" variant="primary">
              View Open Positions
            </Button>
          </motion.div>
        </Container>
      </Section>
    </>
  )
}
