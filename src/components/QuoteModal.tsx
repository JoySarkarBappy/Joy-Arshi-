import { X, Heart } from 'lucide-react';
import { useEffect } from 'react';
import * as motion from 'motion/react-client';
import { AnimatePresence } from 'motion/react';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QuoteModal({ isOpen, onClose }: QuoteModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-surface-container-lowest p-8 md:p-12 rounded-2xl shadow-2xl max-w-lg w-full text-center ambient-shadow border border-outline-variant/30"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="flex justify-center mb-6">
              <Heart className="w-10 h-10 text-secondary fill-current floating-heart" />
            </div>
            
            <h3 className="font-playfair text-2xl md:text-3xl font-semibold text-on-surface mb-4">
              For My Dearest Arshi
            </h3>
            
            <p className="font-playfair text-xl text-on-surface-variant italic leading-relaxed">
              "You are the most beautiful chapter of my life. Every smile you share, every moment we spend together, is a gift I cherish deeply. I love you more than words could ever express."
            </p>
            
            <div className="mt-8">
              <button 
                onClick={onClose}
                className="bg-primary text-on-primary text-xs font-bold px-8 py-3 rounded-full shadow-md hover:shadow-lg hover:bg-surface-tint transition-all uppercase tracking-widest cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
