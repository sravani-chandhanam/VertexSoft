import { motion } from 'framer-motion'
import { Container, Section, Button } from '../components/Common'
import { staggerContainer, staggerItem } from '../utils/animations'
import { Mail, Lock, Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const { login } = useAuth()

  const handleSubmit = (e) => {
    e.preventDefault()
    login(formData.email)
    navigate('/dashboard')
  }

  const handleGoogleSignIn = () => {
    login('google.user@vertexsoft.com')
    navigate('/dashboard')
  }

  const handleGitHubSignIn = () => {
    login('github.user@vertexsoft.com')
    navigate('/dashboard')
  }

  return (
    <Section className="min-h-screen flex items-center pt-32">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Branding */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="hidden lg:block"
          >
            <motion.h1 variants={staggerItem} className="text-5xl font-bold mb-4 gradient-text">
              Welcome Back
            </motion.h1>
            <motion.p variants={staggerItem} className="text-xl text-gray-300 mb-8">
              Access your VertexSoft account and manage your projects.
            </motion.p>
            <motion.div
              variants={staggerItem}
              className="space-y-4"
            >
              {['Secure authentication', 'Cloud-based projects', 'Real-time collaboration'].map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-neon-blue" />
                  <p className="text-gray-400">{feature}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right - Login Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="glass rounded-2xl p-8 md:p-10">
              <h2 className="text-3xl font-bold mb-2">Sign In</h2>
              <p className="text-gray-400 mb-8">Enter your credentials to continue</p>

              <form onSubmit={handleSubmit} className="space-y-6">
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
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm font-semibold text-white">Password</label>
                    <a href="#" className="text-sm text-neon-blue hover:text-neon-cyan transition-colors">
                      Forgot password?
                    </a>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full pl-12 pr-12 py-3 rounded-lg bg-dark-800/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue transition-colors"
                      placeholder="Enter your password"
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

                {/* Remember Me */}
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="remember"
                    className="w-4 h-4 rounded bg-dark-800/50 border border-white/10 accent-neon-blue cursor-pointer"
                  />
                  <label htmlFor="remember" className="text-sm text-gray-400 cursor-pointer">
                    Keep me signed in
                  </label>
                </div>

                {/* Submit Button */}
                <Button type="submit" variant="primary" size="lg" className="w-full">
                  Sign In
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
                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  className="w-full px-4 py-3 rounded-lg border border-white/10 text-white hover:bg-white/5 transition-colors flex items-center justify-center gap-2"
                >
                  <span>📱</span>
                  Continue with Google
                </button>
                <button
                  type="button"
                  onClick={handleGitHubSignIn}
                  className="w-full px-4 py-3 rounded-lg border border-white/10 text-white hover:bg-white/5 transition-colors flex items-center justify-center gap-2"
                >
                  <span>💻</span>
                  Continue with GitHub
                </button>
              </div>

              {/* Sign Up Link */}
              <p className="mt-6 text-center text-gray-400">
                Don't have an account?{' '}
                <Link to="/register" className="text-neon-blue hover:text-neon-cyan transition-colors font-semibold">
                  Sign up
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  )
}
