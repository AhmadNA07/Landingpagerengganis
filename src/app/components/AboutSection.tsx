import { Heart, Users, Award } from 'lucide-react';

export function AboutSection() {
  return (
    <section id="tentang" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl mb-6 text-gray-900">
              Tentang RM Rengganis
            </h2>
            
            <p className="text-lg text-gray-600 mb-6">
              RM Rengganis berdiri sejak 2014, melayani para pelancong dan warga lokal yang melintas di jalur Pekalongan-Dieng. Kami bangga menjadi tempat persinggahan favorit untuk menikmati hidangan hangat di tengah kesejukan pegunungan.
            </p>
            
            <p className="text-lg text-gray-600">
              Dengan pemandangan hijau dataran tinggi dan udara segar, kami menawarkan pengalaman kuliner yang memadukan cita rasa tradisional dengan keramahan khas masyarakat pegunungan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="text-center p-6 bg-emerald-50 rounded-xl">
              <Heart className="w-10 h-10 text-emerald-600 mx-auto mb-3" />
              <h3 className="text-lg mb-2 text-gray-900">Dibuat dengan Cinta</h3>
              <p className="text-gray-600 text-sm">Setiap hidangan disiapkan dengan penuh perhatian</p>
            </div>
            
            <div className="text-center p-6 bg-emerald-50 rounded-xl">
              <Users className="w-10 h-10 text-emerald-600 mx-auto mb-3" />
              <h3 className="text-lg mb-2 text-gray-900">Suasana Keluarga</h3>
              <p className="text-gray-600 text-sm">Atmosfer hangat seperti di rumah sendiri</p>
            </div>
            
            <div className="text-center p-6 bg-emerald-50 rounded-xl">
              <Award className="w-10 h-10 text-emerald-600 mx-auto mb-3" />
              <h3 className="text-lg mb-2 text-gray-900">Kualitas Terjamin</h3>
              <p className="text-gray-600 text-sm">Bahan segar dari petani lokal</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}