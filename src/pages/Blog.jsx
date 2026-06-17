import { motion } from 'framer-motion'
import { Container, Section, SectionTitle, Card, Button } from '../components/Common'
import { staggerContainer, staggerItem } from '../utils/animations'
import { Calendar, User, Tag, ArrowRight } from 'lucide-react'

export default function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: 'The Future of AI in Business',
      excerpt: 'Exploring how artificial intelligence is transforming industries and creating new opportunities.',
      category: 'AI',
      author: 'Sarah Anderson',
      date: '2024-01-15',
      readTime: '5 min read'
    },
    {
      id: 2,
      title: 'Web3 and the Decentralized Web',
      excerpt: 'Understanding blockchain technology and its impact on the future of the internet.',
      category: 'Technology',
      author: 'Michael Chen',
      date: '2024-01-12',
      readTime: '7 min read'
    },
    {
      id: 3,
      title: 'Best Practices for Cloud Security',
      excerpt: 'A comprehensive guide to securing your cloud infrastructure and protecting your data.',
      category: 'Security',
      author: 'Emma Rodriguez',
      date: '2024-01-10',
      readTime: '8 min read'
    },
    {
      id: 4,
      title: 'Building Scalable Applications',
      excerpt: 'Learn the architectural patterns and practices for building applications that scale.',
      category: 'Engineering',
      author: 'David Kumar',
      date: '2024-01-08',
      readTime: '10 min read'
    },
    {
      id: 5,
      title: 'UX Design Trends for 2024',
      excerpt: 'Discover the latest trends in user experience design and how to apply them.',
      category: 'Design',
      author: 'Sarah Anderson',
      date: '2024-01-05',
      readTime: '6 min read'
    },
    {
      id: 6,
      title: 'DevOps Best Practices',
      excerpt: 'Streamline your development workflow with modern DevOps practices and tools.',
      category: 'DevOps',
      author: 'Michael Chen',
      date: '2024-01-01',
      readTime: '9 min read'
    }
  ]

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
              Our Blog
            </motion.h1>
            <motion.p variants={staggerItem} className="text-xl text-gray-300">
              Insights, trends, and best practices from the VertexSoft team
            </motion.p>
          </motion.div>
        </Container>
      </Section>

      {/* Blog Posts */}
      <Section>
        <Container>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {blogPosts.map((post) => (
              <motion.div key={post.id} variants={staggerItem}>
                <Card className="h-full flex flex-col group hover:border-neon-blue/50">
                  {/* Meta */}
                  <div className="flex items-center justify-between mb-4 text-sm text-gray-400">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} className="text-neon-blue" />
                      {new Date(post.date).toLocaleDateString()}
                    </div>
                    <span className="text-neon-cyan">{post.readTime}</span>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold mb-2 group-hover:text-neon-blue transition-colors flex-1">
                    {post.title}
                  </h3>
                  <p className="text-gray-400 mb-4 flex-1">
                    {post.excerpt}
                  </p>

                  {/* Category and Author */}
                  <div className="space-y-3 border-t border-white/10 pt-4">
                    <div className="flex items-center gap-2">
                      <Tag size={14} className="text-neon-blue" />
                      <span className="text-sm text-neon-blue font-semibold">{post.category}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <User size={14} className="text-gray-400" />
                        <span className="text-sm text-gray-400">{post.author}</span>
                      </div>
                      <ArrowRight size={14} className="text-neon-blue group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </Section>

      {/* Subscribe */}
      <Section className="bg-gradient-to-r from-neon-blue/10 via-neon-cyan/10 to-neon-blue/10 border-y border-white/10">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-4xl font-bold mb-4 gradient-text">Stay Updated</h2>
            <p className="text-xl text-gray-300 mb-8">
              Subscribe to our newsletter to get the latest articles delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-dark-800/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue"
              />
              <Button variant="primary" size="lg">
                Subscribe
              </Button>
            </div>
          </motion.div>
        </Container>
      </Section>
    </>
  )
}
