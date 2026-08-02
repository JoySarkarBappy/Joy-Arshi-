export default function Footer() {
  return (
    <footer className="w-full bg-surface-container border-t border-outline-variant/20">
      <div className="flex flex-col md:flex-row justify-between items-center px-gutter py-12 max-w-7xl mx-auto text-center">
        <div className="font-playfair text-xl italic text-secondary mb-4 md:mb-0 font-bold">Joy+Arshi</div>
        <div className="text-tertiary mb-4 md:mb-0">
          © 2026 Crafted with Love
        </div>
        <div className="flex gap-6">
          <a className="text-on-surface-variant hover:text-secondary transition-colors" href="#">Privacy</a>
          <a className="text-on-surface-variant hover:text-secondary transition-colors" href="#">Contact Us</a>
        </div>
      </div>
    </footer>
  );
}
