import { Facebook, Twitter, Instagram, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white pt-16 pb-8 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="space-y-4">
          <div className="font-bold text-2xl">
            V<span className="text-[#FCD34D]">T</span>
          </div>
          <p className="text-gray-500 text-sm">
            A company to establish a service in multi industries.
          </p>
          <div className="flex gap-4">
            <Facebook size={18} className="cursor-pointer" />
            <Twitter size={18} className="cursor-pointer" />
            <Instagram size={18} className="cursor-pointer" />
          </div>
        </div>
        {/* Useful Links Column */}
        <div>
          <h3 className="font-bold mb-4">Useful linkes</h3>
          <ul className="text-sm text-gray-500 space-y-2">
            <li>About</li>
            <li>Contact us</li>
            <li>Why us</li>
          </ul>
        </div>
        {/* Support Column */}
        <div>
          <h3 className="font-bold mb-4">Support</h3>
          <ul className="text-sm text-gray-500 space-y-2">
            <li>Getting started</li>
            <li>Help center</li>
          </ul>
        </div>
        {/* Contacts Column */}
        <div>
          <h3 className="font-bold mb-4">Contacts us</h3>
          <ul className="text-sm text-gray-500 space-y-3">
            <li className="flex items-center gap-2">
              <Mail size={16} /> Vnt@gmail.com
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} /> (010) 123 - 5772
            </li>
          </ul>
        </div>
      </div>
      <div className="text-center text-xs text-gray-400 mt-16">
        Copyright © 2026 VnT
      </div>
    </footer>
  );
}
