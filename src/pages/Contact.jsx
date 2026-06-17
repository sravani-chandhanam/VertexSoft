import { motion } from 'framer-motion'
import { Container, Section, SectionTitle, Button } from '../components/Common'
import { staggerContainer, staggerItem } from '../utils/animations'
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    // Reset form
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
  }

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
              Let's Talk
            </motion.h1>
            <motion.p variants={staggerItem} className="text-xl text-gray-300">
              Have a project in mind? Get in touch with our team and let's bring your ideas to life.
            </motion.p>
          </motion.div>
        </Container>
      </Section>

      {/* Contact Section */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <SectionTitle title="Get In Touch" align="left" />

              <div className="space-y-6">
                {[
                  {
                    icon: Mail,
                    label: 'Email',
                    value: 'hello@vertexsoft.com',
                    href: 'mailto:hello@vertexsoft.com'
                  },
                  {
                    icon: Phone,
                    label: 'Phone',
                    value: '+1 (234) 567-890',
                    href: 'tel:+1234567890'
                  },
                  {
                    icon: MapPin,
                    label: 'Address',
                    value: 'San Francisco, CA 94105',
                    href: '#'
                  }
                ].map((item, idx) => {
                  const Icon = item.icon
                  return (
                    <a key={idx} href={item.href} className="flex items-start gap-4 group">
                      <div className="w-12 h-12 rounded-lg bg-neon-blue/20 flex items-center justify-center flex-shrink-0 group-hover:bg-neon-blue/30 transition-colors">
                        <Icon className="text-neon-blue" size={20} />
                      </div>
                      <div>
                        <p className="font-semibold text-white mb-1">{item.label}</p>
                        <p className="text-gray-400 group-hover:text-neon-blue transition-colors">
                          {item.value}
                        </p>
                      </div>
                    </a>
                  )
                })}
              </div>

              {/* Response Time */}
              <div className="glass rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquare className="text-neon-cyan" size={18} />
                  <p className="font-semibold">Response Time</p>
                </div>
                <p className="text-sm text-gray-400">
                  We typically respond to inquiries within 24 hours.
                </p>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className="lg:col-span-2 space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-white">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-dark-800/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue transition-colors"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-white">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-dark-800/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue transition-colors"
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-white">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-dark-800/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue transition-colors"
                    placeholder="+1 (234) 567-890"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-white">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-dark-800/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue transition-colors"
                    placeholder="How can we help?"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-white">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="6"
                  className="w-full px-4 py-3 rounded-lg bg-dark-800/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue transition-colors resize-none"
                  placeholder="Tell us about your project..."
                  required
                />
              </div>

              <Button type="submit" variant="primary" size="lg" className="w-full">
                <Send size={18} />
                Send Message
              </Button>
            </motion.form>
          </div>
        </Container>
      </Section>

      {/* Office Locations */}
      <Section className="bg-gradient-to-b from-transparent to-neon-blue/5 border-y border-white/10">
        <Container>
          <SectionTitle
            title="Our Offices"
            subtitle="Visit us at any of our global locations"
          />

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              { city: 'San Francisco', country: 'USA', emoji: '🌉' },
              { city: 'London', country: 'UK', emoji: '🇬🇧' },
              { city: 'Singapore', country: 'Singapore', emoji: '🌴' }
            ].map((office, idx) => (
              <motion.div
                key={idx}
                variants={staggerItem}
                className="glass rounded-lg p-6 text-center hover:border-neon-blue/50 transition-all"
              >
                <div className="text-5xl mb-4">{office.emoji}</div>
                <h3 className="text-xl font-bold mb-1">{office.city}</h3>
                <p className="text-gray-400">{office.country}</p>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </Section>
    </>
  )
}
