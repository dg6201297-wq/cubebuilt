export default function About() {
  return (
    <section id="about" className="py-24 bg-brand-950 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-sand-400 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Our team"
              className="rounded-2xl object-cover w-full h-[480px] shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 bg-brand-600 text-white rounded-2xl p-6 shadow-xl">
              <span className="text-4xl font-bold block">15+</span>
              <span className="text-sm text-brand-100">Years of Trust</span>
            </div>
          </div>

          <div>
            <p className="text-brand-300 font-medium text-sm tracking-widest uppercase mb-3">
              About Us
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
              We Help People
              <br />
              Find Home
            </h2>
            <p className="text-white/60 leading-relaxed mb-6">
              Founded in 2010, Flatson has grown from a small local agency into
              a trusted platform connecting buyers and sellers across the
              country. Our mission is simple: make real estate transparent,
              accessible, and stress-free.
            </p>
            <p className="text-white/60 leading-relaxed mb-8">
              With a team of dedicated agents and cutting-edge technology, we've
              helped thousands of families find their perfect home. We believe
              everyone deserves a place they love.
            </p>

            <div className="grid grid-cols-3 gap-6">
              <div>
                <span className="text-3xl font-bold text-white">2,500+</span>
                <p className="text-white/40 text-sm mt-1">Properties</p>
              </div>
              <div>
                <span className="text-3xl font-bold text-white">98%</span>
                <p className="text-white/40 text-sm mt-1">Satisfaction</p>
              </div>
              <div>
                <span className="text-3xl font-bold text-white">50+</span>
                <p className="text-white/40 text-sm mt-1">Agents</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
