import { Heart, Menu } from 'lucide-react';

export default function NavBar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant/30 shadow-sm">
      <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        <div className="font-playfair text-2xl font-semibold text-primary">For My Dear Arshi</div>
        <div className="hidden md:flex gap-8 items-center">
          <a className="text-on-surface-variant hover:text-primary transition-colors text-base" href="#story">Our Story</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors text-base" href="#gallery">Memories</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors text-base" href="#wishes">Wishes</a>
          <button className="scale-95 active:scale-90 transition-transform text-primary">
            <Heart className="w-6 h-6 fill-current" />
          </button>
        </div>
        <div className="md:hidden">
          <Menu className="w-6 h-6 text-primary" />
        </div>
      </div>
    </nav>
  );
}
