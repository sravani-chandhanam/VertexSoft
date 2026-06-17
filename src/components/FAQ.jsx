import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { Container, Section, SectionTitle } from './Common'

export const FAQSection = ({ items }) => {
  const [activeIndex, setActiveIndex] = useState(null)

  return (
    <Section id="faq">
      <Container>
        <SectionTitle
          title="Frequently Asked Questions"
          subtitle="Find answers to common questions about our services"
        />

        <div className="max-w-3xl mx-auto space-y-4">
          {items.map((item, idx) => (
            <FAQItem
              key={item.id}
              item={item}
              isActive={activeIndex === idx}
              onClick={() => setActiveIndex(activeIndex === idx ? null : idx)}
            />
          ))}
        </div>
      </Container>
    </Section>
  )
}

export const FAQItem = ({ item, isActive, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass rounded-lg overflow-hidden"
    >
      <button
        onClick={onClick}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-white/5 transition-colors duration-300"
      >
        <h3 className="text-lg font-semibold text-left text-white">
          {item.question}
        </h3>
        <ChevronDown
          size={20}
          className={`text-neon-blue flex-shrink-0 transition-transform duration-300 ${
            isActive ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-white/10"
          >
            <p className="px-6 py-4 text-gray-300">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
