import { motion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { Button, Card, Container, Section, SectionTitle } from './Common'
import { staggerContainer, staggerItem } from '../utils/animations'

export const PricingSection = ({ plans }) => {
  return (
    <Section id="pricing">
      <Container>
        <SectionTitle
          title="Simple, Transparent Pricing"
          subtitle="Choose the perfect plan for your business needs"
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.id}
              variants={staggerItem}
            >
              <PricingCard plan={plan} />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  )
}

export const PricingCard = ({ plan }) => {
  const isHighlighted = plan.highlighted

  return (
    <motion.div
      whileHover={isHighlighted ? { y: -20 } : { y: -10 }}
      className="h-full"
    >
      <Card
        className={`h-full flex flex-col ${
          isHighlighted
            ? 'border-neon-blue/50 bg-gradient-to-br from-neon-blue/10 to-neon-cyan/10'
            : ''
        }`}
      >
        {/* Badge */}
        {isHighlighted && (
          <div className="flex items-center justify-center mb-4">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-neon-blue/20 text-neon-blue border border-neon-blue/50">
              Most Popular
            </span>
          </div>
        )}

        {/* Plan Name */}
        <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
        <p className="text-gray-400 text-sm mb-6">{plan.description}</p>

        {/* Price */}
        <div className="mb-6">
          {plan.price ? (
            <>
              <span className="text-5xl font-bold text-neon-blue">
                ${plan.price.toLocaleString()}
              </span>
              <span className="text-gray-400">/{plan.period}</span>
            </>
          ) : (
            <p className="text-2xl font-semibold text-neon-cyan">Custom Quote</p>
          )}
        </div>

        {/* CTA Button */}
        <Button
          variant={isHighlighted ? 'primary' : 'secondary'}
          size="lg"
          className="w-full mb-8"
        >
          Get Started
        </Button>

        {/* Divider */}
        <div className="border-t border-white/10 my-6" />

        {/* Features */}
        <ul className="space-y-4 flex-1">
          {plan.features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <Check className="text-neon-cyan flex-shrink-0 mt-0.5" size={18} />
              <span className="text-gray-300 text-sm">{feature}</span>
            </li>
          ))}
        </ul>
      </Card>
    </motion.div>
  )
}
