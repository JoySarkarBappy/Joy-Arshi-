import { Heart } from 'lucide-react';
import * as motion from 'motion/react-client';

export default function Closing({ onOpenModal }: { onOpenModal?: () => void }) {
  return (
    <section className="py-section px-gutter bg-surface-bright text-center relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-primary-container to-transparent"></div>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto py-12"
      >
        <div className="floating-heart text-secondary mb-8 flex justify-center">
          <Heart className="w-12 h-12 fill-current" />
        </div>
        <h2 className="font-playfair text-3xl md:text-4xl font-semibold text-on-surface mb-6">Always Yours, Always Us</h2>
        <p className="font-playfair text-xl md:text-2xl text-on-surface mb-6 italic text-secondary">
          "It feels like I've loved you in every lifetime, and I'll love you in every one to come." ❤️
        </p>
        <p className="text-lg text-on-surface-variant mb-12 italic">
          Thank you for making every moment feel like a masterpiece. You are my greatest gift.
        </p>
        <button onClick={onOpenModal} className="bg-primary text-on-primary text-xs font-bold px-10 py-5 rounded-full shadow-lg hover:shadow-xl hover:bg-surface-tint transition-all active:scale-95 uppercase tracking-[0.2em] cursor-pointer">
          For My Always
        </button>
      </motion.div>
    </section>
  );
}
