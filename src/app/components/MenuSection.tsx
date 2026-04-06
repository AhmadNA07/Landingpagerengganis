import { ImageWithFallback } from './figma/ImageWithFallback';
import { Leaf } from 'lucide-react';

const menuItems = [
  {
    name: 'Ikan Bakar',
    description: 'Ikan segar pilihan dibakar sempurna dengan bumbu rempah khas pegunungan',
    price: 'Rp 35.000',
    image: 'https://images.unsplash.com/photo-1600175074394-f2f4c500f7ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwZ3JpbGxlZCUyMGZpc2glMjBpa2FuJTIwYmFrYXJ8ZW58MXx8fHwxNzc1NDc1NTEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    popular: true
  },
  {
    name: 'Ayam Goreng',
    description: 'Ayam kampung goreng renyah dengan bumbu tradisional yang meresap sempurna',
    price: 'Rp 25.000',
    image: 'https://images.unsplash.com/photo-1732185269471-b62b52ca46f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwZnJpZWQlMjBjaGlja2VuJTIwYXlhbSUyMGdvcmVuZ3xlbnwxfHx8fDE3NzU0NzU1MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    popular: true
  },
  {
    name: 'Ayam Bakar',
    description: 'Ayam bakar dengan bumbu kecap manis dan rempah pilihan, disajikan hangat',
    price: 'Rp 28.000',
    image: 'https://images.unsplash.com/photo-1645066803665-d16a79a21566?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRvbmVzaWFuJTIwZ3JpbGxlZCUyMGNoaWNrZW4lMjBheWFtJTIwYmFrYXJ8ZW58MXx8fHwxNzc1NDc1NTEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    popular: false
  }
];

export function MenuSection() {
  return (
    <section id="menu" className="py-20 bg-gradient-to-b from-white to-emerald-50/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 text-gray-900">
            Menu Pilihan Kami
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hidangan dibuat dengan bahan segar dari kebun lokal
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {menuItems.map((item, index) => (
            <div key={index} className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="relative h-56 overflow-hidden">
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
                {item.popular && (
                  <div className="absolute top-4 right-4 bg-amber-500 text-white px-3 py-1 rounded-full text-sm">
                    Populer
                  </div>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-xl mb-2 text-gray-900">
                  {item.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {item.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-emerald-700 text-xl">
                    {item.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}