import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const fadeUpPreset = (delay = 0, duration = 1.2) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { delay, duration, ease: "easeOut" }
});

const CTA = () => {
  const shouldReduce = useReducedMotion();

  if (shouldReduce) {
    return (
      <section className="py-20 bg-brand-dark relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-20 w-64 h-64 bg-gradient-to-br from-brand-white/10 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-20 w-48 h-48 bg-gradient-to-tr from-brand-white/5 to-transparent rounded-full blur-2xl" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            Grow Your Digital Presence, Let Your Vision Bloom
          </h2>
          <p className="text-xl text-brand-text-gray mb-8 max-w-2xl mx-auto">
            Ready to transform your digital presence? Let's create something extraordinary together.
          </p>
          <button className="btn-primary text-lg px-8 py-4">
            Start Your Project
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>
    );
  }

  return (
    <motion.section 
      {...fadeUpPreset(0.1, 1.0)}
      className="py-20 bg-brand-dark relative overflow-hidden"
    >
      <div className="absolute inset-0">
        <div className="absolute top-10 right-20 w-64 h-64 bg-gradient-to-br from-brand-white/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-20 w-48 h-48 bg-gradient-to-tr from-brand-white/5 to-transparent rounded-full blur-2xl" />
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2 {...fadeUpPreset(0.2, 1.0)} className="text-4xl lg:text-6xl font-bold mb-6">
          Grow Your Digital Presence, Let Your Vision Bloom
        </motion.h2>
        <motion.p {...fadeUpPreset(0.3, 1.0)} className="text-xl text-brand-text-gray mb-8 max-w-2xl mx-auto">
          Ready to transform your digital presence? Let's create something extraordinary together.
        </motion.p>
        <motion.button {...fadeUpPreset(0.4, 1.0)} className="btn-primary text-lg px-8 py-4">
          Start Your Project
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </div>
    </motion.section>
  );
};

export default CTA;