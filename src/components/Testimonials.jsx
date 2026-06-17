import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { Card, Container, Section, SectionTitle } from './Common'
import { staggerContainer, staggerItem, slideInLeft, slideInRight } from '../utils/animations'
import { useState, useEffect } from 'react'

export const TestimonialsSection = ({ testimonials }) => {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [testimonials.length])

  return (
    <Section id="testimonials" className="bg-gradient-to-b from-neon-blue/5 to-transparent border-t border-white/10">
      <Container>
        <SectionTitle
          title="What Our Clients Say"
          subtitle="Trusted by leading companies worldwide"
        />

        {/* Carousel */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left - Text */}
          <motion.div
            key={activeIndex}
            variants={slideInLeft}
            initial="initial"
            animate="animate"
            exit="initial"
            className="space-y-6"
          >
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  className="fill-neon-blue text-neon-blue"
                />
              ))}
            </div>

            <p className="text-2xl md:text-3xl font-bold leading-relaxed">
              {testimonials[activeIndex].content}
            </p>

            <div>
              <p className="font-semibold text-lg">
                {testimonials[activeIndex].name}
              </p>
              <p className="text-gray-400">
                {testimonials[activeIndex].role}
              </p>
            </div>

            {/* Indicators */}
            <div className="flex gap-2 pt-6">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? 'bg-neon-blue w-8'
                      : 'bg-white/20 w-2'
                  }`}
                />
              ))}
            </div>
          </motion.div>

          {/* Right - Avatar Carousel */}
          <motion.div
            key={activeIndex}
            variants={slideInRight}
            initial="initial"
            animate="animate"
            exit="initial"
            className="flex justify-center lg:justify-end"
          >
            <div className="relative w-64 h-64">
              {/* Testimonial Cards Stack */}
              {testimonials.map((testimonial, idx) => {
                const offset = (idx - activeIndex + testimonials.length) % testimonials.length
                return (
                  <motion.div
                    key={idx}
                    animate={{
                      x: offset * 20,
                      y: offset * 20,
                      opacity: offset === 0 ? 1 : 0.5,
                      zIndex: offset === 0 ? 10 : 5 - offset,
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0"
                  >
                    <Card className={offset === 0 ? 'border-neon-blue' : ''}>
                      <div className="flex flex-col items-center text-center">
                        <img
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          className="w-20 h-20 rounded-full mb-4 border-2 border-neon-blue"
                        />
                        <Quote className="text-neon-blue mb-2" size={24} />
                        <p className="text-sm text-gray-300 italic">
                          &ldquo;Great work!&rdquo;
                        </p>
                      </div>
                    </Card>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  )
}

export const TestimonialCard = ({ name, role, content, avatar, rating = 5 }) => {
  return (
    <Card>
      <div className="flex items-start gap-4 mb-4">
        <img
          src={avatar}
          alt={name}
          className="w-12 h-12 rounded-full border-2 border-neon-blue"
        />
        <div>
          <p className="font-semibold">{name}</p>
          <p className="text-sm text-gray-400">{role}</p>
        </div>
      </div>

      <div className="flex gap-1 mb-4">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} size={16} className="fill-neon-blue text-neon-blue" />
        ))}
      </div>

      <p className="text-gray-300 italic">
        &ldquo;{content}&rdquo;
      </p>
    </Card>
  )
}
