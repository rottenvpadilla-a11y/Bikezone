const Navbar = () => {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" className="text-xl font-bold tracking-tight text-stone-900">
          BikeZone
        </a>

        <div className="flex items-center gap-6 text-sm text-stone-600">
          <a href="#home" className="transition hover:text-stone-950">
            Home
          </a>
          <a href="#about" className="transition hover:text-stone-950">
            About
          </a>
          <a href="#bikes" className="transition hover:text-stone-950">
            Bikes
          </a>
          <a href="#contact" className="transition hover:text-stone-950">
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
