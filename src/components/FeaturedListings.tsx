import { Bed, Bath, Maximize, Heart, ArrowRight } from 'lucide-react';

interface Property {
  id: number;
  title: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  sqft: string;
  image: string;
  tag: string;
}

const properties: Property[] = [
  {
    id: 1,
    title: 'Sunset Ridge Villa',
    location: 'Beverly Hills, CA',
    price: '$2,450,000',
    beds: 5,
    baths: 4,
    sqft: '4,200',
    image:
      'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Featured',
  },
  {
    id: 2,
    title: 'Harbor View Penthouse',
    location: 'Manhattan, NY',
    price: '$3,100,000',
    beds: 3,
    baths: 3,
    sqft: '2,800',
    image:
      'https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'New',
  },
  {
    id: 3,
    title: 'Oakwood Modern Flat',
    location: 'Austin, TX',
    price: '$685,000',
    beds: 2,
    baths: 2,
    sqft: '1,450',
    image:
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Hot Deal',
  },
  {
    id: 4,
    title: 'Lakeside Retreat',
    location: 'Lake Tahoe, NV',
    price: '$1,875,000',
    beds: 4,
    baths: 3,
    sqft: '3,100',
    image:
      'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Premium',
  },
  {
    id: 5,
    title: 'Downtown Loft',
    location: 'Chicago, IL',
    price: '$520,000',
    beds: 1,
    baths: 1,
    sqft: '950',
    image:
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'New',
  },
  {
    id: 6,
    title: 'Coastal Breeze Home',
    location: 'Malibu, CA',
    price: '$4,200,000',
    beds: 6,
    baths: 5,
    sqft: '5,600',
    image:
      'https://images.pexels.com/photos/210617/pexels-photo-210617.jpeg?auto=compress&cs=tinysrgb&w=800',
    tag: 'Exclusive',
  },
];

function PropertyCard({ property, index }: { property: Property; index: number }) {
  return (
    <div
      className={`group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 animate-fade-up`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="relative overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-4 left-4 bg-brand-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
          {property.tag}
        </span>
        <button className="absolute top-4 right-4 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-500 hover:text-red-500 transition-colors">
          <Heart className="w-4 h-4" />
        </button>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-gray-900 text-lg">{property.title}</h3>
        </div>
        <p className="text-gray-500 text-sm flex items-center gap-1 mb-4">
          <span className="w-1.5 h-1.5 bg-brand-400 rounded-full" />
          {property.location}
        </p>
        <div className="flex items-center gap-4 text-gray-400 text-sm mb-4 pb-4 border-b border-gray-100">
          <span className="flex items-center gap-1.5">
            <Bed className="w-4 h-4" /> {property.beds} Beds
          </span>
          <span className="flex items-center gap-1.5">
            <Bath className="w-4 h-4" /> {property.baths} Baths
          </span>
          <span className="flex items-center gap-1.5">
            <Maximize className="w-4 h-4" /> {property.sqft} sqft
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-brand-700 font-bold text-xl">{property.price}</span>
          <button className="text-brand-600 hover:text-brand-700 text-sm font-semibold flex items-center gap-1 group/btn">
            Details
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function FeaturedListings() {
  return (
    <section id="listings" className="py-24 bg-sand-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-brand-600 font-medium text-sm tracking-widest uppercase mb-3">
            Featured Properties
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Handpicked Listings
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto">
            Browse our curated collection of premium properties across the most
            sought-after neighborhoods.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {properties.map((property, i) => (
            <PropertyCard key={property.id} property={property} index={i} />
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-white border-2 border-brand-600 text-brand-700 hover:bg-brand-600 hover:text-white font-semibold px-8 py-3 rounded-xl transition-colors">
            View All Properties
          </button>
        </div>
      </div>
    </section>
  );
}
