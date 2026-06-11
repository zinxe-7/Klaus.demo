import Link from "next/link";
import { Globe, MapPin, Phone, Clock, Star, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary-container text-on-primary">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-16 py-16 grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="space-y-6">
          <div className="text-2xl font-bold text-on-primary">Klaus & Sons</div>
          <p className="text-on-primary-container opacity-80 text-sm leading-relaxed">
            Serving our neighbors since 1973 with integrity, precision, and reliable service. Your home comfort is our mission.
          </p>
          <div className="flex gap-3">
            <a href="https://facebook.com" target="_blank" rel="noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-amber-accent transition-all hover:scale-110" aria-label="Facebook">
              <svg className="h-4 w-4 fill-current text-white hover:text-primary-container" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
              </svg>
            </a>
            <a href="https://google.com/maps" target="_blank" rel="noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-amber-accent transition-all hover:scale-110" aria-label="Google">
              <Star className="h-4 w-4" />
            </a>
            <a href="mailto:info@klausandsons.com"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-amber-accent transition-all hover:scale-110" aria-label="Email">
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-base font-bold text-amber-accent mb-6 uppercase tracking-wider">Our Services</h4>
          <ul className="space-y-3 text-sm">
            <li><Link href="/plumbing" className="text-on-primary-container opacity-80 hover:opacity-100 hover:text-amber-accent transition-all inline-block hover:translate-x-1">Plumbing Services</Link></li>
            <li><Link href="/hvac" className="text-on-primary-container opacity-80 hover:opacity-100 hover:text-amber-accent transition-all inline-block hover:translate-x-1">Heating & Air Conditioning</Link></li>
            <li><Link href="/#quote" className="text-on-primary-container opacity-80 hover:opacity-100 hover:text-amber-accent transition-all inline-block hover:translate-x-1">Emergency Service</Link></li>
            <li><Link href="/#quote" className="text-on-primary-container opacity-80 hover:opacity-100 hover:text-amber-accent transition-all inline-block hover:translate-x-1">Financing Options</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-base font-bold text-amber-accent mb-6 uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            <li><Link href="/service-area" className="text-on-primary-container opacity-80 hover:opacity-100 hover:text-amber-accent transition-all inline-block hover:translate-x-1">Service Areas</Link></li>
            <li><Link href="/#reviews" className="text-on-primary-container opacity-80 hover:opacity-100 hover:text-amber-accent transition-all inline-block hover:translate-x-1">Customer Reviews</Link></li>
            <li><Link href="/#about" className="text-on-primary-container opacity-80 hover:opacity-100 hover:text-amber-accent transition-all inline-block hover:translate-x-1">About Us</Link></li>
            <li><Link href="/#quote" className="text-on-primary-container opacity-80 hover:opacity-100 hover:text-amber-accent transition-all inline-block hover:translate-x-1">Get a Quote</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-base font-bold text-amber-accent mb-6 uppercase tracking-wider">Contact Us</h4>
          <div className="space-y-4 text-sm text-on-primary-container">
            <a href="https://maps.google.com/?q=9400+Benson+Ave+Montclair+CA+91763" target="_blank" rel="noreferrer"
              className="flex items-start gap-3 hover:translate-x-1 transition-transform opacity-80 hover:opacity-100">
              <MapPin className="text-amber-accent shrink-0 h-4 w-4 mt-0.5" />
              9400 Benson Ave, Montclair, CA 91763
            </a>
            <a href="tel:9099825698"
              className="flex items-center gap-3 hover:translate-x-1 transition-transform opacity-80 hover:opacity-100">
              <Phone className="text-amber-accent shrink-0 h-4 w-4" />
              (909) 982-5698
            </a>
            <p className="flex items-center gap-3 opacity-80">
              <Clock className="text-amber-accent shrink-0 h-4 w-4" />
              Open 24/7 for Emergencies
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 px-4 text-center text-xs opacity-50">
        © {new Date().getFullYear()} Klaus & Sons Plumbing, Heating & Air Conditioning. All rights reserved. Licensed & Bonded. License #12345678
      </div>
    </footer>
  );
}
