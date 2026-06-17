import { motion } from 'framer-motion'
import { Container, Section, SectionTitle, Button } from '../components/Common'
import { ProjectsSection } from '../components/Projects'
import { staggerContainer, staggerItem } from '../utils/animations'
import { projects } from '../utils/data'
import { ArrowRight } from 'lucide-react'

export default function Projects() {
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
              Our Work
            </motion.h1>
            <motion.p variants={staggerItem} className="text-xl text-gray-300">
              Showcase of our latest projects and success stories
            </motion.p>
          </motion.div>
        </Container>
      </Section>

      {/* Filter Buttons */}
      <Section>
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-3 justify-center mb-12"
          >
            {['All', 'AI', 'Web', 'Mobile', 'Cloud'].map((category, idx) => (
              <button
                key={idx}
                className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
                  idx === 0
                    ? 'bg-neon-blue text-dark-900'
                    : 'border-2 border-neon-blue text-neon-blue hover:bg-neon-blue/10'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </Container>
      </Section>

      {/* Projects */}
      <ProjectsSection projects={projects} />

      {/* Featured Project */}
      <Section className="bg-gradient-to-b from-transparent to-neon-blue/5 border-y border-white/10">
        <Container>
          <SectionTitle
            title="Featured Case Study"
            subtitle="How we transformed a startup into a market leader"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8 md:p-12 overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="bg-dark-800 rounded-2xl aspect-video flex items-center justify-center">
                <span className="text-6xl">📊</span>
              </div>

              <div>
                <h3 className="text-3xl font-bold mb-4">AI Analytics Dashboard</h3>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  We built a comprehensive analytics platform powered by machine learning algorithms that helped our client increase insights by 300% and reduce analysis time by 80%.
                </p>

                <div className="space-y-3 mb-8">
                  {['ML-powered insights', 'Real-time dashboards', '500K+ data points', 'API integrations'].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-gray-300">
                      <div className="w-2 h-2 rounded-full bg-neon-blue" />
                      {item}
                    </div>
                  ))}
                </div>

                <Button variant="primary">
                  Read Full Case Study
                  <ArrowRight size={18} />
                </Button>
              </div>
            </div>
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
            <h2 className="text-4xl font-bold mb-6 gradient-text">Ready to start your next project?</h2>
            <p className="text-xl text-gray-300 mb-8">
              Let's create something amazing together
            </p>
            <Button size="lg" variant="primary">
              Get Started Today
            </Button>
          </motion.div>
        </Container>
      </Section>
    </>
  )
}
