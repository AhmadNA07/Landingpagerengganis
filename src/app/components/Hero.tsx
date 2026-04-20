import { ImageWithFallback } from './figma/ImageWithFallback';
import { MapPin, Clock } from 'lucide-react';

export function Hero() {
  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="beranda" className="relative min-h-screen flex items-center">
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1763048927672-9dfbcedd2722?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwbW91bnRhaW4lMjBsYW5kc2NhcGUlMjBkaWVuZ3xlbnwxfHx8fDE3NzUyODAwMzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Pemandangan Pegunungan Dieng"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 pt-20">
        <div className="max-w-3xl text-white">
          <h2 className="text-5xl md:text-7xl mb-6">
            RM Rengganis
          </h2>

          <p className="text-xl md:text-2xl mb-8 text-gray-100">
            Nikmati kelezatan masakan khas Nusantara di tengah kesejukan dataran tinggi Pekalongan-Dieng
          </p>

          <div className="flex flex-wrap gap-4 mb-8">
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              <MapPin className="w-5 h-5" />
              <span>Jalur Pekalongan - Dieng</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              <Clock className="w-5 h-5" />
              <span>Buka Setiap Hari 07:00 - 21:00</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={scrollToMenu}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-full transition-colors"
            >
              Lihat Menu
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}