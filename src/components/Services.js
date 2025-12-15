import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Globe, Target, Zap, TrendingUp } from 'lucide-react';

const fadeUpPreset = (delay = 0, duration = 1.2) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { delay, duration, ease: "easeOut" }
});

const Services = () => {
  const shouldReduce = useReducedMotion();

  const services = [
    {
      icon: Globe,
      title: 'Web Development',
      description: 'Custom websites and web applications built with modern technologies and best practices.'
    },
    {
      icon: Target,
      title: 'Digital Strategy',
      description: 'Strategic planning and consultation to help your business succeed in the digital landscape.'
    },
    {
      icon: Zap,
      title: 'Brand Identity',
      description: 'Creating compelling brand identities that resonate with your target audience.'
    },
    {
      icon: TrendingUp,
      title: 'Growth Marketing',
      description: 'Data-driven marketing strategies to accelerate your business growth and reach.'
    }
  ];

  if (shouldReduce) {
    return (
      <section className="py-20 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Our Services
            </h2>
            <p className="text-xl text-brand-text-gray max-w-3xl mx-auto">
              We offer comprehensive digital solutions to help your business thrive in the modern marketplace.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={service.title} className="service-card">
                  <div className="mb-6">
                    <Icon className="w-12 h-12 text-brand-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
                  <p className="text-brand-text-gray">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <motion.section 
      {...fadeUpPreset(0.1, 1.0)}
      className="py-20 bg-brand-dark"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeUpPreset(0.2, 1.0)} className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Our Services
          </h2>
          <p className="text-xl text-brand-text-gray max-w-3xl mx-auto">
            We offer comprehensive digital solutions to help your business thrive in the modern marketplace.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div 
                key={service.title} 
                {...fadeUpPreset(0.3 + index * 0.1, 0.8)}
                className="service-card"
              >
                <div className="mb-6">
                  <Icon className="w-12 h-12 text-brand-white" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
                <p className="text-brand-text-gray">{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
};

export default Services;