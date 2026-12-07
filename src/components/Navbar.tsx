import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Gsap3DButton } from './Gsap3DButton';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#portfolio', label: 'Portfólio' },
    { href: '#teleatendimento', label: 'Teleatendimento' },
    { href: '#abordagem', label: 'Abordagem' },
    { href: '#duvidas', label: 'Dúvidas' },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  const useSolidSurface = isScrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        useSolidSurface
          ? 'bg-[#F8F6F1]/95 text-[#1C1B19] border-b border-[#E4DFD5]'
          : 'bg-gradient-to-b from-[#141311]/70 to-transparent text-[#F8F6F1] border-b border-transparent'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 h-11 sm:h-16 lg:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#inicio"
          className={`font-serif text-lg sm:text-2xl font-medium tracking-tight whitespace-nowrap shrink-0 transition-colors ${
            useSolidSurface ? 'text-[#1C1B19]' : 'text-[#F8F6F1]'
          }`}
        >
          Helena Vasconcelos
        </a>

        {/* Zone 2: 4 Single-line Text Navigation Links */}
        <nav
          aria-label="Navegação principal"
          className={`hidden md:flex items-center gap-7 text-sm font-normal ${
            useSolidSurface ? 'text-[#57534E]' : 'text-[#EAE5DC]'
          }`}
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`transition-colors duration-200 underline-offset-4 hover:underline whitespace-nowrap shrink-0 ${
                useSolidSurface ? 'hover:text-[#1C1B19]' : 'hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary GSAP 3D Transparent Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:block">
            <Gsap3DButton
              href="#contato"
              surface={useSolidSurface ? 'dark-on-light' : 'light-on-dark'}
              className="px-5 py-2 text-xs tracking-wide"
            >
              Contato inicial
            </Gsap3DButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className={`md:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm transition-colors cursor-pointer ${
              useSolidSurface
                ? 'text-[#1C1B19] hover:bg-[#EBE6DC]'
                : 'text-[#F8F6F1] hover:bg-white/10'
            }`}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E4DFD5] bg-[#F8F6F1] text-[#1C1B19] px-5 py-5">
          <nav aria-label="Navegação mobile" className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="py-2 text-base text-[#1C1B19] border-b border-[#EAE5DC]"
              >
                {item.label}
              </a>
            ))}
            <Gsap3DButton
              href="#contato"
              onClick={handleNavClick}
              surface="dark-on-light"
              className="mt-2 px-5 py-3 text-sm w-full"
            >
              Contato inicial
            </Gsap3DButton>
          </nav>
        </div>
      )}
    </header>
  );
}
