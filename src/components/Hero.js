import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const fadeUpPreset = (delay = 0, duration = 1.2) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { delay, duration, ease: "easeOut" }
});

const Hero = () => {
  const shouldReduce = useReducedMotion();

  if (shouldReduce) {
    return (
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-brand-dark pt-16">
        <div className="absolute inset-0">
          {/* Floating Elements */}
          <div className="floating-element top-20 right-20 w-32 h-32 bg-brand-white rounded-full animate-float" />
          <div className="floating-element top-40 right-60 w-20 h-20 bg-brand-white rounded-full animate-float-delayed" />
          <div className="floating-element top-60 right-40 w-16 h-16 bg-brand-white rounded-full animate-float-delayed-2" />
          <div className="floating-element bottom-40 left-20 w-24 h-24 bg-brand-white rounded-full animate-float" />
          <div className="floating-element bottom-60 left-60 w-12 h-12 bg-brand-white rounded-full animate-float-delayed" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-left">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
                Crafting <span className="text-gradient">Digital</span><br />
                Masterpieces
              </h1>
              <p className="text-xl text-brand-text-gray mb-8 max-w-lg">
                Partnering with businesses to establish bold digital identities, drive growth, and create impactful online experiences.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn-primary">
                  See More
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button className="btn-secondary">
                  Get In Touch
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Right Content - Privacy Notice */}
            <div className="flex justify-end">
              <div className="bg-brand-gray/50 backdrop-blur-sm border border-brand-light-gray rounded-2xl p-6 max-w-sm">
                <h3 className="text-xl font-semibold mb-3">We Value Your Privacy</h3>
                <p className="text-brand-text-gray text-sm mb-4">
                  This website uses cookies to enhance your browsing experience. Read more
                </p>
                <button className="w-full bg-brand-white text-brand-dark py-2 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors duration-300">
                  Accept
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Right Text */}
        <div className="absolute bottom-8 right-8 text-right">
          <div className="text-brand-white font-bold text-2xl mb-2">W.</div>
          <div className="text-brand-text-gray text-sm transform rotate-90 origin-bottom-right">
            Honors
          </div>
        </div>
      </section>
    );
  }

  return (
    <motion.section 
      {...fadeUpPreset(0.1, 1.0)}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-brand-dark pt-16"
    >
      <div className="absolute inset-0">
        {/* Floating Elements */}
        <div className="floating-element top-20 right-20 w-32 h-32 bg-brand-white rounded-full animate-float" />
        <div className="floating-element top-40 right-60 w-20 h-20 bg-brand-white rounded-full animate-float-delayed" />
        <div className="floating-element top-60 right-40 w-16 h-16 bg-brand-white rounded-full animate-float-delayed-2" />
        <div className="floating-element bottom-40 left-20 w-24 h-24 bg-brand-white rounded-full animate-float" />
        <div className="floating-element bottom-60 left-60 w-12 h-12 bg-brand-white rounded-full animate-float-delayed" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div {...fadeUpPreset(0.2, 1.0)} className="text-left">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              Crafting <span className="text-gradient">Digital</span><br />
              Masterpieces
            </h1>
            <p className="text-xl text-brand-text-gray mb-8 max-w-lg">
              Partnering with businesses to establish bold digital identities, drive growth, and create impactful online experiences.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary">
                See More
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="btn-secondary">
                Get In Touch
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>

          {/* Right Content - Privacy Notice */}
          <motion.div {...fadeUpPreset(0.4, 1.0)} className="flex justify-end">
            <div className="bg-brand-gray/50 backdrop-blur-sm border border-brand-light-gray rounded-2xl p-6 max-w-sm">
              <h3 className="text-xl font-semibold mb-3">We Value Your Privacy</h3>
              <p className="text-brand-text-gray text-sm mb-4">
                This website uses cookies to enhance your browsing experience. Read more
              </p>
              <button className="w-full bg-brand-white text-brand-dark py-2 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors duration-300">
                Accept
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Right Text */}
      <div className="absolute bottom-8 right-8 text-right">
        <div className="text-brand-white font-bold text-2xl mb-2">W.</div>
        <div className="text-brand-text-gray text-sm transform rotate-90 origin-bottom-right">
          Honors
        </div>
      </div>
    </motion.section>
  );
};

export default Hero;