import Image from 'next/image';

const promotions = [
  {
    id: 1,
    title: "Diskon Lebaran ke Turki",
    image: "https://images.unsplash.com/photo-1541432906342-0474343e7915?auto=format&fit=crop&w=800&q=80",
    description: "Nikmati keindahan Turki saat lebaran dengan diskon hingga 20%.",
    date: "10-20 April 2026"
  },
  {
    id: 2,
    title: "Summer in Europe",
    image: "https://images.unsplash.com/photo-1499856871940-a09627c6dcf6?auto=format&fit=crop&w=800&q=80",
    description: "Jelajahi musim panas di Eropa Barat. Paris, Amsterdam, Berlin.",
    date: "June - August 2026"
  },
  {
    id: 3,
    title: "Staycation Jakarta",
    image: "https://images.unsplash.com/photo-1565434192671-dc53240213d2?auto=format&fit=crop&w=800&q=80",
    description: "Staycation hemat di hotel bintang 5 Jakarta.",
    date: "Weekend Promo"
  },
  // Add more placeholders
    {
    id: 4,
    title: "Raja Ampat Diving",
    image: "https://images.unsplash.com/photo-1516690553959-71a414d6b9b6?auto=format&fit=crop&w=800&q=80",
    description: "Paket diving eksklusif di Raja Ampat.",
    date: "All Year 2026"
  }
];

export default function MediaPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Media Promosi</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {promotions.map((promo) => (
          <div key={promo.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition duration-300">
            <div className="relative h-56">
               <img
                src={promo.image}
                alt={promo.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <div className="text-sm text-blue-600 font-semibold mb-2">{promo.date}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{promo.title}</h3>
              <p className="text-gray-600 mb-4">{promo.description}</p>
              <button className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition">
                Lihat Detail
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
