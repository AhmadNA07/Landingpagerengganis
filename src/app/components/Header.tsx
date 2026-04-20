import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Logo } from './Logo';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo />
          <div>
            <h1 className="font-bold text-xl text-emerald-900">RM Rengganis</h1>
            <p className="text-xs text-emerald-700">Cita Rasa Pegunungan</p>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <button onClick={() => scrollToSection('beranda')} className="text-gray-700 hover:text-emerald-700 transition-colors">
            Beranda
          </button>
          <button onClick={() => scrollToSection('menu')} className="text-gray-700 hover:text-emerald-700 transition-colors">
            Menu
          </button>
          <button onClick={() => scrollToSection('lokasi')} className="text-gray-700 hover:text-emerald-700 transition-colors">
            Lokasi
          </button>
          <a
            href="https://wa.me/6282227080997?text=Halo%20RM%20Rengganis%2C%20saya%20ingin%20bertanya%20tentang%20menu"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-700 text-white px-5 py-2 rounded-full hover:bg-emerald-800 transition-colors"
          >
            Hubungi
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-gray-700"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            <button onClick={() => scrollToSection('beranda')} className="text-gray-700 hover:text-emerald-700 transition-colors text-left">
              Beranda
            </button>
            <button onClick={() => scrollToSection('menu')} className="text-gray-700 hover:text-emerald-700 transition-colors text-left">
              Menu
            </button>
            <button onClick={() => scrollToSection('lokasi')} className="text-gray-700 hover:text-emerald-700 transition-colors text-left">
              Lokasi
            </button>
            <a
              href="https://wa.me/6282227080997?text=Halo%20RM%20Rengganis%2C%20saya%20ingin%20bertanya%20tentang%20menu"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-700 text-white px-6 py-2 rounded-full hover:bg-emerald-800 transition-colors text-center"
            >
              Hubungi
            </a>
          </div>
        </div>
      )}
    </header>
  );
}