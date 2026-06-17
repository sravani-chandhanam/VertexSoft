import { motion } from 'framer-motion'
import { ExternalLink, ArrowRight } from 'lucide-react'
import { Card, Container, Section, SectionTitle } from './Common'
import { staggerContainer, staggerItem } from '../utils/animations'

export const ProjectsSection = ({ projects }) => {
  return (
    <Section id="projects">
      <Container>
        <SectionTitle
          title="Featured Projects"
          subtitle="Showcasing our latest and greatest work"
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {projects.map((project) => (
            <motion.div key={project.id} variants={staggerItem}>
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  )
}

export const ProjectCard = ({ project }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group cursor-pointer"
    >
      <Card className="overflow-hidden h-full">
        {/* Image */}
        <div className="relative mb-4 rounded-lg overflow-hidden aspect-video bg-dark-800">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Content */}
        <div className="space-y-3">
          <h3 className="text-xl font-bold text-white group-hover:text-neon-blue transition-colors duration-300">
            {project.title}
          </h3>
          <a
            href={project.url || project.image}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-neon-blue pt-2 group-hover:gap-3 transition-all duration-300"
          >
            <span className="text-sm font-semibold">View Project</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </Card>
    </motion.div>
  )
}
