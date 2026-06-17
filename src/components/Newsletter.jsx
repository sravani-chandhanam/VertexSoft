import { motion } from 'framer-motion'
import { Mail, Send } from 'lucide-react'
import { Button, Container, Section } from './Common'
import { useState } from 'react'

export const NewsletterSection = () => {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail('')
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  return (
    <Section id="newsletter" className="bg-gradient-to-r from-neon-blue/10 via-neon-cyan/10 to-neon-blue/10 border-y border-white/10">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Stay Updated with VertexSoft
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Subscribe to our newsletter for the latest updates, insights, and offers
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full pl-12 pr-4 py-3 rounded-lg bg-dark-800/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue transition-colors duration-300"
                required
              />
            </div>
            <Button type="submit" variant="primary" size="lg">
              <Send size={18} />
              Subscribe
            </Button>
          </form>

          {submitted && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-neon-cyan text-sm mt-3"
            >
              ✓ Thanks for subscribing!
            </motion.p>
          )}
        </motion.div>
      </Container>
    </Section>
  )
}
