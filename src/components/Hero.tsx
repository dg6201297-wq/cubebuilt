import { Search, MapPin, Home, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-brand-950/80 via-brand-900/60 to-brand-950/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="max-w-3xl">
          <p className="text-brand-300 font-medium text-sm tracking-widest uppercase mb-4 animate-fade-up">
            Premium Real Estate
          </p>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6 animate-fade-up animation-delay-100">
            Find Your
            <br />
            Perfect Home
          </h1>
          <p className="text-lg md:text-xl text-white/70 max-w-lg mb-10 animate-fade-up animation-delay-200">
            Discover exceptional properties in prime locations. Your dream home
            is just a search away.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-4 md:p-6 shadow-2xl max-w-4xl animate-fade-up animation-delay-300">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Location"
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition"
              />
            </div>
            <div className="relative">
              <Home className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition appearance-none">
                <option>Property Type</option>
                <option>Apartment</option>
                <option>House</option>
                <option>Villa</option>
                <option>Penthouse</option>
              </select>
            </div>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium">$</span>
              <input
                type="text"
                placeholder="Max Price"
                className="w-full pl-8 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition"
              />
            </div>
            <button className="bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors">
              <Search className="w-5 h-5" />
              Search
            </button>
          </div>
        </div>

        <div className="flex items-center gap-8 mt-12 animate-fade-up animation-delay-400">
          <div>
            <span className="text-3xl font-bold text-white">2,500+</span>
            <p className="text-white/50 text-sm mt-1">Properties Listed</p>
          </div>
          <div className="w-px h-12 bg-white/20" />
          <div>
            <span className="text-3xl font-bold text-white">1,200+</span>
            <p className="text-white/50 text-sm mt-1">Happy Clients</p>
          </div>
          <div className="w-px h-12 bg-white/20" />
          <div>
            <span className="text-3xl font-bold text-white">15+</span>
            <p className="text-white/50 text-sm mt-1">Years Experience</p>
          </div>
        </div>
      </div>

      <a
        href="#listings"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors animate-bounce"
      >
        <ChevronDown className="w-6 h-6" />
      </a>
    </section>
  );
}
