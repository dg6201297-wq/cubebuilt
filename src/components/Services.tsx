import { Home, TrendingUp, Shield, KeyRound } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Property Search',
    desc: 'Access thousands of verified listings with advanced filters to find exactly what you need.',
  },
  {
    icon: TrendingUp,
    title: 'Market Insights',
    desc: 'Data-driven analytics and trends to help you make confident investment decisions.',
  },
  {
    icon: Shield,
    title: 'Secure Transactions',
    desc: 'End-to-end escrow protection and verified documentation for every deal.',
  },
  {
    icon: KeyRound,
    title: 'Selling Made Easy',
    desc: 'List your property with professional photography, staging advice, and targeted marketing.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-brand-600 font-medium text-sm tracking-widest uppercase mb-3">
              Our Services
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Everything You Need
              <br />
              <span className="text-brand-600">In One Place</span>
            </h2>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Whether you're buying your first home or selling your tenth, we
              provide the tools, expertise, and support to make every
              transaction seamless and successful.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold px-7 py-3 rounded-xl transition-colors"
            >
              Get Started
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {services.map((svc, i) => (
              <div
                key={svc.title}
                className={`p-6 rounded-2xl bg-sand-50 hover:bg-brand-50 border border-transparent hover:border-brand-100 transition-all duration-300 group animate-fade-up`}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-brand-100 group-hover:bg-brand-200 rounded-xl flex items-center justify-center mb-4 transition-colors">
                  <svc.icon className="w-6 h-6 text-brand-700" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{svc.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
