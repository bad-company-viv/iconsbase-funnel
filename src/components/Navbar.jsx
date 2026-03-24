function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#0b1630]/8 bg-[#f5f0e7]/80 backdrop-blur-xl">
      <nav className="section-shell py-3 sm:py-4">
        <div className="flex items-center justify-between gap-3">
          <a className="min-w-0 flex items-center gap-3" href="#hero" aria-label="IconsBase home">
            <img src="/logo.png" alt="IconsBase" className="h-8 w-auto sm:h-12" />
          </a>

          <div className="flex items-center gap-2 sm:gap-3">
            <a href="#program" className="hidden sm:inline-flex cta-secondary">
              Explore Program
            </a>
            <a href="#apply" className="cta-primary px-4 py-3 sm:px-6">
              <span className="sm:hidden">Apply</span>
              <span className="hidden sm:inline">Apply Now</span>
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
