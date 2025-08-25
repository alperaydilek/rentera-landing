import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navItems = [
  { href: '#ozellikler', label: 'Özellikler' },
  { href: '#entegrasyonlar', label: 'Entegrasyonlar' },
  { href: '#temalar', label: 'Temalar' },
  { href: '#fiyatlandirma', label: 'Fiyatlandırma' },
  { href: '#referanslar', label: 'Referanslar' },
];

export const NavBar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white bg-opacity-95 backdrop-blur-md border-b border-white border-opacity-20 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a
              href="#"
              className="text-2xl font-bold text-ink hover:text-primary-600 transition-colors duration-200"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              Rentera
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className="text-sm font-medium text-ink hover:text-primary-600 transition-colors duration-200 focus-ring rounded-lg px-2 py-1"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Hemen Başlayın Button */}
          <div className="hidden md:block">
            <button
              onClick={() => {
                const element = document.querySelector('#form');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group relative px-6 py-2 bg-transparent border-2 border-purple-500 text-purple-600 font-semibold rounded-xl transition-all duration-300 focus-ring overflow-hidden hover:text-white"
            >
              <span className="relative z-10">Hemen Başlayın</span>
              <div className="absolute inset-0 bg-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg bg-white bg-opacity-10 backdrop-blur-md border border-white border-opacity-20 hover:bg-white hover:bg-opacity-20 transition-all duration-200 focus-ring"
              aria-label="Menüyü aç/kapat"
            >
              {isMobileMenuOpen ? (
                <X size={20} className="text-ink" />
              ) : (
                <Menu size={20} className="text-ink" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden fixed top-0 right-0 h-full w-64 bg-white bg-opacity-95 backdrop-blur-md border-l border-white border-opacity-20 shadow-xl transform transition-transform duration-300 ease-in-out z-50">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-ink">Menü</h3>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                >
                  <X size={20} className="text-ink" />
                </button>
              </div>
              <div className="space-y-2">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href);
                    }}
                    className="block px-3 py-2 text-sm font-medium text-ink hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all duration-200"
                  >
                    {item.label}
                  </a>
                ))}
                <button
                  onClick={() => {
                    const element = document.querySelector('#form');
                    element?.scrollIntoView({ behavior: 'smooth' });
                    setIsMobileMenuOpen(false);
                  }}
                  className="group relative w-full mt-4 px-4 py-2 bg-transparent border-2 border-purple-500 text-purple-600 font-semibold rounded-xl transition-all duration-300 overflow-hidden hover:text-white"
                >
                  <span className="relative z-10">Hemen Başlayın</span>
                  <div className="absolute inset-0 bg-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
