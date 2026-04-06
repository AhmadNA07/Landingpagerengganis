import { Instagram, Facebook, Mail } from 'lucide-react';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 max-w-4xl mx-auto">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Logo className="brightness-150" />
              <div>
                <h3 className="font-bold text-xl">RM Rengganis</h3>
                <p className="text-sm text-gray-400">Cita Rasa Pegunungan</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Hidangan tradisional dengan kesegaran pegunungan. Melayani dengan sepenuh hati sejak 2014.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-lg">Ikuti Kami</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 text-center text-gray-400 text-sm">
          <p>© 2024 RM Rengganis. Semua hak dilindungi.</p>
        </div>
      </div>
    </footer>
  );
}