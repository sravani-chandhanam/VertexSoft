import { motion } from 'framer-motion'
import { Container, Section } from '../components/Common'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { staggerContainer, staggerItem } from '../utils/animations'
import { LogOut, Download, Settings } from 'lucide-react'

import { useAuth } from '../context/AuthContext'

export default function Dashboard() {
  const data = [
    { month: 'Jan', projects: 12, completed: 8 },
    { month: 'Feb', projects: 19, completed: 15 },
    { month: 'Mar', projects: 15, completed: 12 },
    { month: 'Apr', projects: 25, completed: 18 },
    { month: 'May', projects: 22, completed: 19 },
    { month: 'Jun', projects: 28, completed: 25 }
  ]

  const pieData = [
    { name: 'AI Solutions', value: 35 },
    { name: 'Web Dev', value: 25 },
    { name: 'Mobile', value: 20 },
    { name: 'Others', value: 20 }
  ]

  const COLORS = ['#00d4ff', '#b000ff', '#ff006e', '#00ff88']

  const { user } = useAuth()

  return (
    <>
      {/* Header */}
      <Section className="pt-32 pb-8 border-b border-white/10">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between"
          >
            <div>
              <h1 className="text-4xl font-bold gradient-text">Dashboard</h1>
              <p className="text-gray-400 mt-2">Welcome back, {user?.name || 'Guest'}! Here's your project overview.</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                <Settings size={20} className="text-gray-400" />
              </button>
              <button className="px-6 py-3 rounded-lg bg-red-500/20 text-red-300 hover:bg-red-500/30 transition-colors flex items-center gap-2">
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </motion.div>
        </Container>
      </Section>

      {/* Stats Cards */}
      <Section>
        <Container>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              { label: 'Total Projects', value: '28', change: '+5 this month' },
              { label: 'Completed', value: '25', change: '+3 this month' },
              { label: 'In Progress', value: '2', change: 'On track' },
              { label: 'Team Members', value: '12', change: '+2 recent' }
            ].map((stat, idx) => (
              <motion.div key={idx} variants={staggerItem}>
                <div className="glass rounded-lg p-6">
                  <p className="text-gray-400 text-sm mb-2">{stat.label}</p>
                  <p className="text-4xl font-bold gradient-text mb-1">{stat.value}</p>
                  <p className="text-sm text-gray-500">{stat.change}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Projects Over Time */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 glass rounded-lg p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">Projects Timeline</h3>
                <button className="flex items-center gap-2 text-sm text-neon-blue hover:text-neon-cyan transition-colors">
                  <Download size={16} />
                  Export
                </button>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis stroke="rgba(255,255,255,0.5)" />
                  <YAxis stroke="rgba(255,255,255,0.5)" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(17,24,39,0.8)',
                      border: '1px solid rgba(0,212,255,0.3)',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="projects" stroke="#00d4ff" strokeWidth={2} dot={{ fill: '#00d4ff' }} />
                  <Line type="monotone" dataKey="completed" stroke="#00ff88" strokeWidth={2} dot={{ fill: '#00ff88' }} />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Service Distribution */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass rounded-lg p-6"
            >
              <h3 className="text-xl font-bold mb-6">Service Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(17,24,39,0.8)',
                      border: '1px solid rgba(0,212,255,0.3)',
                      borderRadius: '8px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>
          </div>

          {/* Recent Projects */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-lg p-6 mt-6"
          >
            <h3 className="text-xl font-bold mb-6">Recent Projects</h3>
            <div className="space-y-4">
              {[
                { name: 'AI Analytics Dashboard', status: 'In Progress', progress: 75 },
                { name: 'Mobile Banking App', status: 'In Progress', progress: 60 },
                { name: 'E-Commerce Platform', status: 'Completed', progress: 100 }
              ].map((project, idx) => (
                <div key={idx} className="p-4 rounded-lg bg-white/5 border border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-semibold">{project.name}</p>
                    <span className={`text-sm font-semibold ${
                      project.status === 'Completed' ? 'text-green-400' : 'text-neon-blue'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  <div className="w-full bg-dark-800 rounded-full h-2 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-neon-blue to-neon-cyan transition-all duration-500"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-2">{project.progress}% Complete</p>
                </div>
              ))}
            </div>
          </motion.div>
        </Container>
      </Section>
    </>
  )
}
