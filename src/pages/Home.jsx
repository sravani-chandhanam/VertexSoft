import { motion } from 'framer-motion'
import { Button, Container, Section, SectionTitle } from '../components/Common'
import { HeroSection, StatsSection } from '../components/Hero'
import { ServicesSection } from '../components/Services'
import { ProjectsSection } from '../components/Projects'
import { TestimonialsSection } from '../components/Testimonials'
import { PricingSection } from '../components/Pricing'
import { FAQSection } from '../components/FAQ'
import { NewsletterSection } from '../components/Newsletter'
import { services, projects, testimonials, pricingPlans, faqItems, stats } from '../utils/data'
import { staggerContainer, staggerItem } from '../utils/animations'

export default function Home() {
  return (
    <>
      <HeroSection
        title="Engineering the Future"
        subtitle="Cutting-edge AI and software solutions powering tomorrow's businesses. Transform your ideas into reality with VertexSoft."
        ctaText="Book a Demo"
        ctaLink="/demo"
      />

      {/* Trusted Companies */}
      <Section className="py-12 border-b border-white/10">
        <Container>
          <p className="text-center text-gray-400 mb-8 text-sm font-semibold">
            TRUSTED BY LEADING COMPANIES
          </p>
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              'Google', 'Microsoft', 'Amazon', 'Apple',
              'Meta', 'Netflix', 'Tesla', 'SpaceX'
            ].map((company, idx) => (
              <motion.div
                key={idx}
                variants={staggerItem}
                className="text-center text-gray-400 hover:text-neon-blue transition-colors duration-300 cursor-pointer"
              >
                <p className="font-semibold text-sm">{company}</p>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </Section>

      {/* Stats */}
      <StatsSection stats={stats} />

      {/* Services */}
      <ServicesSection services={services} />

      {/* Projects */}
      <ProjectsSection projects={projects} />

      {/* Testimonials */}
      <TestimonialsSection testimonials={testimonials} />

      {/* Pricing */}
      <PricingSection plans={pricingPlans} />

      {/* CTA Section */}
      <Section className="bg-gradient-to-br from-neon-blue/20 to-neon-cyan/20 border-y border-white/10">
        <Container>
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.h2 variants={staggerItem} className="text-5xl font-bold mb-6 gradient-text">
              Ready to Transform Your Business?
            </motion.h2>
            <motion.p variants={staggerItem} className="text-xl text-gray-300 mb-8">
              Let's work together to bring your vision to life with innovative technology solutions.
            </motion.p>
            <motion.div variants={staggerItem} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="primary">
                Schedule a Consultation
              </Button>
              <Button size="lg" variant="secondary">
                Explore Our Work
              </Button>
            </motion.div>
          </motion.div>
        </Container>
      </Section>

      {/* FAQ */}
      <FAQSection items={faqItems} />

      {/* Newsletter */}
      <NewsletterSection />
    </>
  )
}
