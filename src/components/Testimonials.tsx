import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'First-time Buyer',
    text: 'Flatson made buying my first home incredibly easy. The search tools are intuitive, and my agent was responsive and knowledgeable every step of the way.',
    rating: 5,
  },
  {
    name: 'David Chen',
    role: 'Property Investor',
    text: 'The market insights feature alone is worth it. I\'ve closed three investment deals using data from Flatson, and each one exceeded my ROI expectations.',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    role: 'Home Seller',
    text: 'Sold my condo in just 12 days. The professional photos and staging advice made all the difference. I got above asking price!',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-sand-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-brand-600 font-medium text-sm tracking-widest uppercase mb-3">
            Testimonials
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`bg-white rounded-2xl p-7 shadow-sm hover:shadow-md transition-shadow relative animate-fade-up`}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <Quote className="w-8 h-8 text-brand-200 mb-4" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="w-4 h-4 text-sand-400 fill-sand-400"
                  />
                ))}
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">{t.text}</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-100 rounded-full flex items-center justify-center text-brand-700 font-semibold text-sm">
                  {t.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
