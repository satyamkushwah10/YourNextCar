import Link from 'next/link';
import { Car } from 'lucide-react';
import { SITE_NAME, SITE_TAGLINE } from '@/utils/constants';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 text-orange-500 font-bold text-xl mb-2">
            <Car className="w-6 h-6" /> {SITE_NAME}
          </div>
          <p className="text-sm">{SITE_TAGLINE}</p>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/cars" className="hover:text-orange-500">Buy Cars</Link></li>
            <li><Link href="/sell" className="hover:text-orange-500">Sell Your Car</Link></li>
            <li><Link href="/compare" className="hover:text-orange-500">Compare Cars</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3">Account</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/auth/login" className="hover:text-orange-500">Login</Link></li>
            <li><Link href="/auth/register" className="hover:text-orange-500">Register</Link></li>
            <li><Link href="/dashboard" className="hover:text-orange-500">Dashboard</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-3">Contact</h4>
          <p className="text-sm">support@yournextcar.com</p>
          <p className="text-sm mt-1">+91 1800-XXX-XXXX</p>
        </div>
      </div>
      <div className="border-t border-gray-800 text-center py-4 text-sm">
        © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
      </div>
    </footer>
  );
}
