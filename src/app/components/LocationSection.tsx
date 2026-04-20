import { MapPin, Phone, Clock, Navigation } from 'lucide-react';

export function LocationSection() {
  return (
    <section id="lokasi" className="py-20 bg-emerald-50/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">
            Lokasi & Kontak
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Kunjungi kami di perjalanan menuju Dieng
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-2xl p-8 md:p-10 text-white shadow-xl">
            <h3 className="text-2xl mb-6">Informasi Kontak</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm mb-3">
                  <MapPin className="w-6 h-6" />
                </div>
                <h4 className="text-lg mb-2">Alamat</h4>
                <p className="text-white/90 text-sm">
                  Jl. Dieng KM 12, Desa Kayupuring, Petungkriyono, Pekalongan
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm mb-3">
                  <Phone className="w-6 h-6" />
                </div>
                <h4 className="text-lg mb-2">WhatsApp</h4>
                <a
                  href="https://wa.me/6282227080997"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/90 text-sm hover:text-white transition-colors"
                >
                  0822-2708-0997
                </a>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm mb-3">
                  <Clock className="w-6 h-6" />
                </div>
                <h4 className="text-lg mb-2">Jam Buka</h4>
                <p className="text-white/90 text-sm">Setiap Hari<br/>07:00 - 21:00 WIB</p>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-2xl overflow-hidden shadow-xl h-[400px] bg-gray-200">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126341.57396537374!2d109.67884395!3d-7.2025!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7025!3y0x2e7025!5e0!3m2!1sen!2sid!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale hover:grayscale-0 transition-all duration-300"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}