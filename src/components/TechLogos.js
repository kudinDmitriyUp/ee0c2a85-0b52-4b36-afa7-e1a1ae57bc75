import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const fadeUpPreset = (delay = 0, duration = 1.2) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { delay, duration, ease: "easeOut" }
});

const TechLogos = () => {
  const shouldReduce = useReducedMotion();

  const logos = [
    { name: 'Adobe', logo: 'Aa' },
    { name: 'AWS', logo: 'aws' },
    { name: 'Notion', logo: 'N' },
    { name: 'Zapier', logo: 'Z' },
    { name: 'Next.js', logo: 'NEXT.' },
    { name: 'Figma', logo: 'figma' },
    { name: 'React', logo: 'React' }
  ];

  if (shouldReduce) {
    return (
      <section className="py-16 bg-brand-dark border-t border-brand-light-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16">
            {logos.map((tech, index) => (
              <div
                key={tech.name}
                className="flex items-center justify-center opacity-40 hover:opacity-80 transition-opacity duration-300"
              >
                <span className="text-brand-white text-lg font-medium">
                  {tech.logo}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <motion.section 
      {...fadeUpPreset(0.1, 1.0)}
      className="py-16 bg-brand-dark border-t border-brand-light-gray"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16">
          {logos.map((tech, index) => (
            <motion.div
              key={tech.name}
              {...fadeUpPreset(index * 0.1, 0.8)}
              className="flex items-center justify-center opacity-40 hover:opacity-80 transition-opacity duration-300"
            >
              <span className="text-brand-white text-lg font-medium">
                {tech.logo}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default TechLogos;