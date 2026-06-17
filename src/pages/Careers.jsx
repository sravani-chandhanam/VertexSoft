import { motion } from 'framer-motion'
import { Container, Section, SectionTitle, Card, Button } from '../components/Common'
import { staggerContainer, staggerItem } from '../utils/animations'
import { careerPositions } from '../utils/data'
import { MapPin, Clock, ExternalLink } from 'lucide-react'

export default function Careers() {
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
              Join Our Team
            </motion.h1>
            <motion.p variants={staggerItem} className="text-xl text-gray-300">
              Help us build the future. We're looking for talented individuals to join our growing team.
            </motion.p>
          </motion.div>
        </Container>
      </Section>

      {/* Benefits */}
      <Section className="bg-gradient-to-b from-neon-blue/5 to-transparent border-y border-white/10">
        <Container>
          <SectionTitle
            title="Why Join VertexSoft?"
            subtitle="Work with brilliant minds on cutting-edge projects"
          />

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              { icon: '💰', title: 'Competitive Salary', desc: 'Industry-leading compensation' },
              { icon: '🏥', title: 'Health Benefits', desc: 'Comprehensive coverage' },
              { icon: '🌍', title: 'Remote Work', desc: 'Work from anywhere' },
              { icon: '🚀', title: 'Growth', desc: 'Career development opportunities' },
              { icon: '🎓', title: 'Learning', desc: 'Training and certifications' },
              { icon: '👥', title: 'Team Culture', desc: 'Collaborative environment' },
              { icon: '⏰', title: 'Flexible Hours', desc: 'Work-life balance' },
              { icon: '🎉', title: 'Fun Events', desc: 'Regular team activities' }
            ].map((benefit, idx) => (
              <motion.div key={idx} variants={staggerItem}>
                <Card>
                  <div className="text-4xl mb-3">{benefit.icon}</div>
                  <h3 className="font-bold mb-2">{benefit.title}</h3>
                  <p className="text-gray-400 text-sm">{benefit.desc}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </Section>

      {/* Open Positions */}
      <Section>
        <Container>
          <SectionTitle
            title="Open Positions"
            subtitle="Currently hiring across all departments"
          />

          <motion.div
            className="space-y-4"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {careerPositions.map((position) => (
              <motion.div
                key={position.id}
                variants={staggerItem}
              >
                <Card className="p-6 hover:border-neon-blue/50 group cursor-pointer">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-bold group-hover:text-neon-blue transition-colors">
                          {position.title}
                        </h3>
                        <span className="px-2 py-1 rounded text-xs font-semibold bg-neon-blue/20 text-neon-blue">
                          {position.type}
                        </span>
                      </div>
                      <p className="text-gray-400 text-sm mb-3">{position.department}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                        <div className="flex items-center gap-1">
                          <MapPin size={14} className="text-neon-blue" />
                          {position.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock size={14} className="text-neon-blue" />
                          {position.posted}
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <ExternalLink size={18} />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </Section>

      {/* Culture */}
      <Section className="bg-gradient-to-b from-transparent to-neon-blue/5 border-t border-white/10">
        <Container>
          <SectionTitle
            title="Our Culture"
            subtitle="A place where innovation thrives"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-2xl font-bold mb-2">Collaborative</h3>
                <p className="text-gray-400">
                  We believe great things happen when brilliant minds come together to solve problems.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Innovative</h3>
                <p className="text-gray-400">
                  We encourage experimentation and embrace new ideas from everyone on the team.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Inclusive</h3>
                <p className="text-gray-400">
                  Diversity drives innovation. We celebrate different perspectives and backgrounds.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-8 h-96 flex items-center justify-center"
            >
              <span className="text-6xl">🎯</span>
            </motion.div>
          </div>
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
            <h2 className="text-4xl font-bold mb-6 gradient-text">Don't see a position for you?</h2>
            <p className="text-xl text-gray-300 mb-8">
              Send us your resume and let's talk about how you can contribute to VertexSoft.
            </p>
            <Button size="lg" variant="primary">
              Send Your Resume
            </Button>
          </motion.div>
        </Container>
      </Section>
    </>
  )
}
