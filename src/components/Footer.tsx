import { Building2 } from 'lucide-react';

const footerLinks = {
  Properties: ['Apartments', 'Houses', 'Villas', 'Penthouses', 'Commercial'],
  Company: ['About Us', 'Our Team', 'Careers', 'Press', 'Blog'],
  Support: ['Help Center', 'Contact Us', 'Privacy Policy', 'Terms of Service'],
};

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <a href="#" className="flex items-center gap-2 mb-5">
              <Building2 className="w-7 h-7 text-brand-400" />
              <span className="text-xl font-bold tracking-tight">
                flatson<span className="text-sand-400">.sale</span>
              </span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Your trusted partner in finding the perfect property. We make real
              estate simple, transparent, and rewarding.
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-sm mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-400 text-sm hover:text-brand-400 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Flatson.sale. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-500 hover:text-brand-400 text-sm transition-colors">
              Privacy
            </a>
            <a href="#" className="text-gray-500 hover:text-brand-400 text-sm transition-colors">
              Terms
            </a>
            <a href="#" className="text-gray-500 hover:text-brand-400 text-sm transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
