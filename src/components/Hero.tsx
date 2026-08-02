import { Heart } from 'lucide-react';
import * as motion from 'motion/react-client';

export default function Hero() {
  return (
    <header className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-section px-gutter text-center overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 rounded-full bg-secondary-fixed blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 rounded-full bg-primary-fixed blur-3xl"></div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 max-w-4xl mx-auto"
      >
        <div className="mb-12 inline-block p-4 border border-outline-variant/40 rounded-full animate-pulse">
          <Heart className="text-primary w-8 h-8 fill-current" />
        </div>
        
        <h1 className="font-playfair text-4xl md:text-6xl font-bold text-on-surface mb-6 tracking-tight">
          Happy Girlfriend Day, My Love
        </h1>
        <p className="font-playfair text-xl md:text-2xl text-on-surface-variant mb-16 italic">
          Every day with you is a celebration of the heart.
        </p>
        
        <div className="relative w-full max-w-4xl mx-auto ambient-shadow rounded-xl overflow-hidden p-2 bg-surface-container-lowest">
          <div className="aspect-[1.49] overflow-hidden rounded-lg">
            <img 
              alt="Romantic primary photo" 
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBg7Hu-k6YyVezzKuMtk77OTEVK4awi7g4aoYg7krh8bv86J7b3ltztxPNsTULo0BtCUvGyOGEYzORqJNUQ75D-x8B9hf3BxXfmLRa5kRrZ3WOaEKCvvu_1ZMBKhaC5H66qT2482H4A78ey3jVeuUQ3sw2rVZQIz_Lf5CETjoO3iJJ6DGdcBcmcGCN8e3KEqxxVnokW7QGlxUHf1RaLTC1ywz3Ro8-T_HmIUmaF3X3_Z_DbE1slRv7PJodytScFBtgMlSw" 
            />
          </div>
          <div className="absolute inset-4 border border-white/20 pointer-events-none rounded-md"></div>
        </div>
      </motion.div>
    </header>
  );
}
