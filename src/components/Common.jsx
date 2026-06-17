import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer, staggerItem } from '../utils/animations'

export const Container = ({ children, className = '' }) => (
  <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
    {children}
  </div>
)

export const Section = ({ children, className = '', id = '' }) => (
  <section id={id} className={`py-20 lg:py-32 overflow-hidden ${className}`}>
    <Container>{children}</Container>
  </section>
)

export const SectionTitle = ({ title, subtitle, align = 'center' }) => (
  <motion.div
    variants={fadeInUp}
    initial="initial"
    whileInView="animate"
    viewport={{ once: true }}
    className={`mb-16 ${align === 'center' ? 'text-center' : ''}`}
  >
    <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
      {title}
    </h2>
    {subtitle && (
      <p className="text-xl text-gray-400 max-w-2xl mx-auto">
        {subtitle}
      </p>
    )}
  </motion.div>
)

export const Button = ({ children, variant = 'primary', size = 'md', className = '', ...props }) => {
  const baseStyles = 'font-semibold rounded-lg transition-all duration-300 inline-flex items-center gap-2'

  const variants = {
    primary: 'bg-gradient-to-r from-neon-blue to-neon-cyan text-dark-900 hover:shadow-glow-lg',
    secondary: 'border-2 border-neon-blue text-neon-blue hover:bg-neon-blue/10',
    ghost: 'text-white hover:text-neon-cyan'
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  }

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export const Card = ({ children, className = '', hover = true }) => (
  <div className={`glass rounded-2xl p-6 md:p-8 ${hover ? 'card-hover' : ''} ${className}`}>
    {children}
  </div>
)

export const GlowCard = ({ children, className = '', animated = false }) => (
  <motion.div
    whileHover={animated ? { scale: 1.05 } : {}}
    className={`relative rounded-2xl overflow-hidden ${className}`}
  >
    <div className="glass p-6 md:p-8">
      {children}
    </div>
  </motion.div>
)

export const Badge = ({ children, color = 'blue' }) => {
  const colors = {
    blue: 'bg-blue-500/20 text-blue-300',
    purple: 'bg-purple-500/20 text-purple-300',
    pink: 'bg-pink-500/20 text-pink-300',
    green: 'bg-green-500/20 text-green-300'
  }

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${colors[color]}`}>
      {children}
    </span>
  )
}

export const Grid = ({ children, cols = 3, className = '' }) => (
  <motion.div
    variants={staggerContainer}
    initial="initial"
    whileInView="animate"
    viewport={{ once: true }}
    className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-${cols} gap-6 md:gap-8 ${className}`}
  >
    {children}
  </motion.div>
)

export const Gradient = ({ from, to, children, className = '' }) => (
  <div className={`bg-gradient-to-br ${from} ${to} ${className}`}>
    {children}
  </div>
)
