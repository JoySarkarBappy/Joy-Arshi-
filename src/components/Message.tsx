import { Sparkles, Quote } from 'lucide-react';
import * as motion from 'motion/react-client';

export default function Message() {
  return (
    <section className="bg-surface-container-low py-section px-gutter">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto text-center"
      >
        <div className="flex justify-center mb-8">
          <div className="h-px w-24 bg-primary-container self-center"></div>
          <Sparkles className="mx-4 text-primary w-6 h-6" />
          <div className="h-px w-24 bg-primary-container self-center"></div>
        </div>
        <blockquote className="max-w-3xl mx-auto flex flex-col items-center">
          <Quote className="text-primary-container w-12 h-12 opacity-50 block mb-6" />
          <p className="font-playfair text-2xl md:text-3xl font-semibold text-on-surface leading-relaxed mb-8">
            "You are the melody to my heart and the light in my world. Thank you for being you."
          </p>
          <cite className="text-xs font-bold text-primary uppercase tracking-widest not-italic">
            Always & Forever
          </cite>
        </blockquote>
      </motion.div>
    </section>
  );
}
