import { useState } from 'react'
import { motion } from 'framer-motion'
import { Container, Section, Button } from '../components/Common'
import { staggerContainer, staggerItem } from '../utils/animations'
import { Check, Sparkles } from 'lucide-react'

export default function Demo() {
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')
  const [accepted, setAccepted] = useState(false)
  const [details, setDetails] = useState({
    firstName: '',
    lastName: '',
    companyName: '',
    companySize: '',
    country: '',
    phone: '',
    referral: '',
    notes: ''
  })

  const handleEmailSubmit = (e) => {
    e.preventDefault()
    if (!email || !accepted) return
    setStep(2)
  }

  const handleDetailsChange = (e) => {
    setDetails({
      ...details,
      [e.target.name]: e.target.value
    })
  }

  const handleFinalSubmit = (e) => {
    e.preventDefault()
    console.log('Demo details submitted:', { email, ...details })
    setStep(3)
  }

  return (
    <> 
      <Section className="pt-32">
        <Container>
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="max-w-3xl mx-auto text-center"
          >
            <motion.div variants={staggerItem}>
              <p className="inline-flex items-center gap-2 rounded-full border border-neon-blue/20 bg-neon-blue/5 px-4 py-2 text-sm font-semibold text-neon-blue mb-6">
                <Sparkles size={16} /> Book a demo
              </p>
            </motion.div>
            <motion.h1 variants={staggerItem} className="text-5xl md:text-6xl font-bold mb-6 gradient-text">
              Schedule a live demo
            </motion.h1>
            <motion.p variants={staggerItem} className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
              {step === 1
                ? 'Enter your work email to continue and our team will reach out with a tailored demo experience for your business.'
                : step === 2
                ? 'Almost done! Fill in a few more details to personalize your demo.'
                : 'Great! Your demo request has been received. Our team will contact you shortly.'}
            </motion.p>
          </motion.div>
        </Container>
      </Section>

      <Section className="bg-gradient-to-br from-neon-blue/5 to-neon-cyan/10 border-y border-white/10">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr] items-start">
            {step === 1 && (
              <motion.form
                variants={staggerContainer}
                initial="initial"
                animate="animate"
                onSubmit={handleEmailSubmit}
                className="space-y-6"
              >
                <motion.div variants={staggerItem} className="glass rounded-3xl p-8 border border-white/10 shadow-glow-lg">
                  <div className="mb-6">
                    <p className="text-sm uppercase tracking-[0.3em] text-neon-blue font-semibold mb-2">Work email*</p>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your work email"
                      className="w-full rounded-2xl border border-white/10 bg-dark-900/80 px-5 py-4 text-white placeholder-gray-500 focus:border-neon-blue focus:outline-none transition-colors"
                      required
                    />
                  </div>

                  <motion.div variants={staggerItem} className="flex items-start gap-3">
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={accepted}
                        onChange={(e) => setAccepted(e.target.checked)}
                        className="peer sr-only"
                        required
                      />
                      <span className="h-5 w-5 rounded-lg border border-white/10 bg-dark-900/80 flex items-center justify-center transition-colors peer-checked:bg-neon-blue peer-checked:border-neon-blue">
                        {accepted && <Check size={14} className="text-dark-900" />}
                      </span>
                      <span className="ml-3 text-gray-300 text-sm">
                        I agree to the VertexSoft <span className="text-neon-blue hover:text-neon-cyan transition-colors">Terms of Use</span> and Privacy Policy.
                      </span>
                    </label>
                  </motion.div>

                  <motion.div variants={staggerItem} className="mt-6">
                    <Button type="submit" variant="primary" size="lg" className="w-full justify-center">
                      Continue
                    </Button>
                  </motion.div>
                </motion.div>
              </motion.form>
            )}

            {step === 2 && (
              <motion.form
                variants={staggerContainer}
                initial="initial"
                animate="animate"
                onSubmit={handleFinalSubmit}
                className="space-y-6"
              >
                <motion.div variants={staggerItem} className="glass rounded-3xl p-8 border border-white/10 shadow-glow-lg">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <label className="block text-sm font-semibold mb-2 text-white">First name*</label>
                      <input
                        type="text"
                        name="firstName"
                        value={details.firstName}
                        onChange={handleDetailsChange}
                        className="w-full rounded-2xl border border-white/10 bg-dark-900/80 px-4 py-3 text-white placeholder-gray-500 focus:border-neon-blue focus:outline-none transition-colors"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2 text-white">Last name*</label>
                      <input
                        type="text"
                        name="lastName"
                        value={details.lastName}
                        onChange={handleDetailsChange}
                        className="w-full rounded-2xl border border-white/10 bg-dark-900/80 px-4 py-3 text-white placeholder-gray-500 focus:border-neon-blue focus:outline-none transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2 mt-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2 text-white">Company name*</label>
                      <input
                        type="text"
                        name="companyName"
                        value={details.companyName}
                        onChange={handleDetailsChange}
                        className="w-full rounded-2xl border border-white/10 bg-dark-900/80 px-4 py-3 text-white placeholder-gray-500 focus:border-neon-blue focus:outline-none transition-colors"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2 text-white">Company size*</label>
                      <select
                        name="companySize"
                        value={details.companySize}
                        onChange={handleDetailsChange}
                        className="w-full rounded-2xl border border-white/10 bg-dark-900/80 px-4 py-3 text-white focus:border-neon-blue focus:outline-none transition-colors"
                        required
                      >
                        <option value="">Please Select</option>
                        <option value="1-10">1-10</option>
                        <option value="11-50">11-50</option>
                        <option value="51-200">51-200</option>
                        <option value="200+">200+</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2 mt-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2 text-white">Country*</label>
                      <select
                        name="country"
                        value={details.country}
                        onChange={handleDetailsChange}
                        className="w-full rounded-2xl border border-white/10 bg-dark-900/80 px-4 py-3 text-white focus:border-neon-blue focus:outline-none transition-colors"
                        required
                      >
                        <option value="">Please Select</option>
                        <option value="USA">USA</option>
                        <option value="UK">UK</option>
                        <option value="Canada">Canada</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2 text-white">Phone number*</label>
                      <input
                        type="tel"
                        name="phone"
                        value={details.phone}
                        onChange={handleDetailsChange}
                        className="w-full rounded-2xl border border-white/10 bg-dark-900/80 px-4 py-3 text-white placeholder-gray-500 focus:border-neon-blue focus:outline-none transition-colors"
                        placeholder="+1 (234) 567-890"
                        required
                      />
                    </div>
                  </div>

                  <div className="mt-6">
                    <label className="block text-sm font-semibold mb-2 text-white">How did you hear about us?</label>
                    <input
                      type="text"
                      name="referral"
                      value={details.referral}
                      onChange={handleDetailsChange}
                      className="w-full rounded-2xl border border-white/10 bg-dark-900/80 px-4 py-3 text-white placeholder-gray-500 focus:border-neon-blue focus:outline-none transition-colors"
                      placeholder="Search engine, referral, social media..."
                    />
                  </div>

                  <div className="mt-6">
                    <label className="block text-sm font-semibold mb-2 text-white">Is there anything you would like us to know?</label>
                    <textarea
                      name="notes"
                      value={details.notes}
                      onChange={handleDetailsChange}
                      rows="5"
                      className="w-full rounded-2xl border border-white/10 bg-dark-900/80 px-4 py-3 text-white placeholder-gray-500 focus:border-neon-blue focus:outline-none transition-colors resize-none"
                      placeholder="Tell us more about your project or goals..."
                    />
                  </div>

                  <div className="mt-6 flex flex-col gap-4 sm:flex-row">
                    <Button type="button" variant="secondary" size="lg" className="w-full justify-center" onClick={() => setStep(1)}>
                      Back
                    </Button>
                    <Button type="submit" variant="primary" size="lg" className="w-full justify-center">
                      Submit Request
                    </Button>
                  </div>
                </motion.div>
              </motion.form>
            )}

            {step === 3 && (
              <motion.div variants={staggerItem} className="glass rounded-3xl p-8 border border-white/10 shadow-glow-lg text-center">
                <div className="mx-auto mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-neon-blue/10 text-neon-blue">
                  <Check size={32} />
                </div>
                <h2 className="text-4xl font-bold mb-4">You're all set!</h2>
                <p className="text-gray-300 mb-6">
                  Thanks for requesting a demo. We’ll contact you shortly to schedule the best time.
                </p>
                <Button type="button" variant="secondary" size="lg" className="mx-auto">
                  Return Home
                </Button>
              </motion.div>
            )}

            <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-6">
              <motion.div variants={staggerItem} className="glass rounded-3xl p-8 border border-white/10 shadow-glow-lg">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-gray-400 text-sm">20%+</p>
                    <p className="text-3xl font-bold text-white">increase in project profitability</p>
                  </div>
                </div>
                <div className="text-sm text-neon-blue hover:text-neon-cyan transition-colors cursor-pointer">
                  Customer Story
                </div>
              </motion.div>

              <motion.div variants={staggerItem} className="glass rounded-3xl p-8 border border-white/10 shadow-glow-lg">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-gray-400 text-sm">20%+</p>
                    <p className="text-3xl font-bold text-white">increase in utilization</p>
                  </div>
                </div>
                <div className="text-sm text-neon-blue hover:text-neon-cyan transition-colors cursor-pointer">
                  Customer Story
                </div>
              </motion.div>

              <motion.div variants={staggerItem} className="glass rounded-3xl p-8 border border-white/10 shadow-glow-lg">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-gray-400 text-sm">5-6 h</p>
                    <p className="text-3xl font-bold text-white">saved weekly on reporting</p>
                  </div>
                </div>
                <div className="text-sm text-neon-blue hover:text-neon-cyan transition-colors cursor-pointer">
                  Customer Story
                </div>
              </motion.div>

              <motion.div variants={staggerItem} className="grid grid-cols-2 gap-4">
                {['Leader', 'Shortlist', 'Front Runners', 'GetApp'].map((label, idx) => (
                  <div key={idx} className="glass rounded-3xl p-4 text-center border border-white/10">
                    <p className="text-sm text-gray-400">{label}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </Container>
      </Section>
    </>
  )
}
