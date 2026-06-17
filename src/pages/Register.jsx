import { motion } from 'framer-motion'
import { Container, Section, Button } from '../components/Common'
import { staggerContainer, staggerItem } from '../utils/animations'
import { Mail, Lock, User, Building, Eye, EyeOff, CheckCircle } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Register() {
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    fullName: '',
    company: '',
    email: '',
    password: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Registration attempt:', formData)
  }

  return (
    <Section className="min-h-screen flex items-center pt-32">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Benefits */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="hidden lg:block"
          >
            <motion.h1 variants={staggerItem} className="text-5xl font-bold mb-4 gradient-text">
              Get Started Today
            </motion.h1>
            <motion.p variants={staggerItem} className="text-xl text-gray-300 mb-8">
              Join thousands of companies using VertexSoft to power their digital transformation.
            </motion.p>
            <motion.div
              variants={staggerItem}
              className="space-y-4"
            >
              {[
                'Free trial for 14 days',
                'No credit card required',
                'Access to all features',
                'Priority support'
              ].map((benefit, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle className="text-neon-cyan flex-shrink-0" size={20} />
                  <p className="text-gray-300">{benefit}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right - Registration Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="glass rounded-2xl p-8 md:p-10">
              <h2 className="text-3xl font-bold mb-2">Create Account</h2>
              <p className="text-gray-400 mb-8">Join VertexSoft and start your journey</p>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-semibold mb-2 text-white">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full pl-12 pr-4 py-3 rounded-lg bg-dark-800/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue transition-colors"
                      placeholder="John Doe"
                      required
                    />
                  </div>
                </div>

                {/* Company */}
                <div>
                  <label className="block text-sm font-semibold mb-2 text-white">Company</label>
                  <div className="relative">
                    <Building className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full pl-12 pr-4 py-3 rounded-lg bg-dark-800/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue transition-colors"
                      placeholder="Your Company"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold mb-2 text-white">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pl-12 pr-4 py-3 rounded-lg bg-dark-800/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue transition-colors"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-semibold mb-2 text-white">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full pl-12 pr-12 py-3 rounded-lg bg-dark-800/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue transition-colors"
                      placeholder="Minimum 8 characters"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                {/* Terms */}
                <div className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    id="terms"
                    className="w-4 h-4 rounded bg-dark-800/50 border border-white/10 accent-neon-blue cursor-pointer mt-0.5"
                  />
                  <label htmlFor="terms" className="text-sm text-gray-400 cursor-pointer">
                    I agree to the{' '}
                    <a href="#" className="text-neon-blue hover:text-neon-cyan transition-colors">
                      Terms of Service
                    </a>{' '}
                    and{' '}
                    <a href="#" className="text-neon-blue hover:text-neon-cyan transition-colors">
                      Privacy Policy
                    </a>
                  </label>
                </div>

                {/* Submit Button */}
                <Button type="submit" variant="primary" size="lg" className="w-full">
                  Create Account
                </Button>
              </form>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/10" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-dark-800 text-gray-400">or</span>
                </div>
              </div>

              {/* OAuth Buttons */}
              <div className="space-y-3">
                <button className="w-full px-4 py-3 rounded-lg border border-white/10 text-white hover:bg-white/5 transition-colors flex items-center justify-center gap-2">
                  <span>📱</span>
                  Sign up with Google
                </button>
                <button className="w-full px-4 py-3 rounded-lg border border-white/10 text-white hover:bg-white/5 transition-colors flex items-center justify-center gap-2">
                  <span>💻</span>
                  Sign up with GitHub
                </button>
              </div>

              {/* Sign In Link */}
              <p className="mt-6 text-center text-gray-400">
                Already have an account?{' '}
                <Link to="/login" className="text-neon-blue hover:text-neon-cyan transition-colors font-semibold">
                  Sign in
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  )
}
