import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { Button, Container, Section } from './Common'
import { fadeInUp, staggerContainer, staggerItem } from '../utils/animations'

export const HeroSection = ({ title, subtitle, ctaText, ctaLink, image }) => {
  return (
    <Section className="pt-32 md:pt-40 pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Content */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="space-y-6"
        >
          <motion.div variants={staggerItem}>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight gradient-text mb-4">
              {title}
            </h1>
          </motion.div>

          <motion.p
            variants={staggerItem}
            className="text-xl text-gray-300 leading-relaxed max-w-lg"
          >
            {subtitle}
          </motion.p>

          <motion.div
            variants={staggerItem}
            className="flex flex-wrap gap-4 pt-4"
          >
            <Button size="lg" variant="primary" onClick={() => window.location.href = ctaLink}>
              {ctaText}
              <ChevronRight size={20} />
            </Button>
            <Button size="lg" variant="secondary">
              Learn More
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={staggerItem}
            className="grid grid-cols-3 gap-4 pt-12 border-t border-white/10"
          >
            <div>
              <p className="text-3xl font-bold text-neon-blue">500+</p>
              <p className="text-gray-400 text-sm">Projects Completed</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-neon-cyan">150+</p>
              <p className="text-gray-400 text-sm">Team Members</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-neon-blue">99.9%</p>
              <p className="text-gray-400 text-sm">Uptime SLA</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Image/Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/20 to-neon-cyan/20 rounded-3xl blur-3xl" />
          <div className="glass rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 to-transparent pointer-events-none" />
            <div className="relative bg-dark-800 rounded-2xl aspect-video overflow-hidden shadow-glow-lg">
              <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-r from-neon-blue via-cyan-400 to-purple-500 opacity-40" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(0,212,255,0.25),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(136,255,255,0.08),_transparent_35%)]" />
              <div className="relative h-full p-6 flex flex-col gap-5">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <div className="w-24 h-3 rounded-full bg-white/20" />
                    <div className="w-40 h-3 rounded-full bg-white/10" />
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="col-span-2 bg-white/5 border border-white/10 rounded-3xl p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-sm text-gray-400">Revenue</p>
                        <p className="text-2xl font-bold text-white">$1.2M</p>
                      </div>
                      <div className="text-sm text-neon-cyan">+18.4%</div>
                    </div>
                    <div className="h-28 rounded-3xl bg-gradient-to-r from-neon-blue to-cyan-300 p-4">
                      <div className="h-full rounded-3xl bg-dark-900/40 backdrop-blur-sm p-3 flex items-end gap-2">
                        <div className="h-12 w-5 rounded-full bg-neon-blue" />
                        <div className="h-16 w-5 rounded-full bg-cyan-400" />
                        <div className="h-20 w-5 rounded-full bg-purple-400" />
                        <div className="h-14 w-5 rounded-full bg-cyan-300" />
                        <div className="h-18 w-5 rounded-full bg-white" />
                      </div>
                    </div>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-3xl p-4 flex flex-col justify-between">
                    <div>
                      <p className="text-sm text-gray-400">Active Users</p>
                      <p className="text-2xl font-bold text-white">8.7k</p>
                    </div>
                    <div className="mt-4 grid gap-3">
                      <div className="h-3 rounded-full bg-neon-blue/70 w-5/6" />
                      <div className="h-3 rounded-full bg-neon-blue/40 w-4/6" />
                      <div className="h-3 rounded-full bg-neon-blue/20 w-3/6" />
                    </div>
                  </div>
                </div>

                <div className="flex-1 grid grid-cols-2 gap-4">
                  <div className="bg-white/5 border border-white/10 rounded-3xl p-4">
                    <p className="text-sm text-gray-400 mb-3">Task Completion</p>
                    <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full w-4/5 bg-neon-cyan" />
                    </div>
                    <p className="mt-3 text-sm text-gray-300">80% complete</p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-3xl p-4">
                    <p className="text-sm text-gray-400 mb-3">Uptime</p>
                    <div className="h-20 rounded-3xl bg-dark-900/80 flex flex-col justify-center items-center">
                      <p className="text-3xl font-bold text-neon-blue">99.9%</p>
                      <p className="text-sm text-gray-400">Last 30 days</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-white/5 border border-white/10 rounded-3xl p-4 text-center">
                    <p className="text-sm text-gray-400">New Leads</p>
                    <p className="text-xl font-bold text-white">412</p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-3xl p-4 text-center">
                    <p className="text-sm text-gray-400">Support Tickets</p>
                    <p className="text-xl font-bold text-white">27</p>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-3xl p-4 text-center">
                    <p className="text-sm text-gray-400">Forecast</p>
                    <p className="text-xl font-bold text-white">+14%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  )
}

export const FloatingParticles = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-neon-blue rounded-full opacity-20"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            delay: i * 0.5,
          }}
        />
      ))}
    </div>
  )
}

export const StatsSection = ({ stats }) => {
  return (
    <Section className="bg-gradient-to-r from-neon-blue/5 to-neon-cyan/5 border-y border-white/10">
      <Container>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              variants={staggerItem}
              className="text-center"
            >
              <p className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                {stat.value}
              </p>
              <p className="text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  )
}
