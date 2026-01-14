import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 font-bold text-lg mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white text-sm font-bold">
                📚
              </div>
              <span>Akademi Voli</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Platform pembelajaran bola voli online terbaik di Indonesia.
              Belajar dan praktik teknik-teknik voli dari pelatih berpengalaman.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-gray-400 hover:text-primary transition-all hover:scale-110 p-2 hover:bg-gray-800 rounded-lg"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-primary transition-all hover:scale-110 p-2 hover:bg-gray-800 rounded-lg"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-primary transition-all hover:scale-110 p-2 hover:bg-gray-800 rounded-lg"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-primary transition-all hover:scale-110 p-2 hover:bg-gray-800 rounded-lg"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Tautan Cepat */}
          <div>
            <h3 className="font-semibold mb-5 text-white text-base">
              Tautan Cepat
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-gray-400 hover:text-primary transition-colors hover:translate-x-1 inline-block"
                >
                  Tentang Kami
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-primary transition-colors hover:translate-x-1 inline-block"
                >
                  Video Tutorial
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-primary transition-colors hover:translate-x-1 inline-block"
                >
                  Materi Pembelajaran
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-primary transition-colors hover:translate-x-1 inline-block"
                >
                  Harga & Paket
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-primary transition-colors hover:translate-x-1 inline-block"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Kategori */}
          <div>
            <h3 className="font-semibold mb-5 text-white text-base">
              Kategori
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-primary transition-colors hover:translate-x-1 inline-block"
                >
                  Teknik Dasar
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-primary transition-colors hover:translate-x-1 inline-block"
                >
                  Passing & Setting
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-primary transition-colors hover:translate-x-1 inline-block"
                >
                  Servis & Spike
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-primary transition-colors hover:translate-x-1 inline-block"
                >
                  Blocking & Defense
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-primary transition-colors hover:translate-x-1 inline-block"
                >
                  Strategi Tim
                </a>
              </li>
            </ul>
          </div>

          {/* Hubungi Kami */}
          <div>
            <h3 className="font-semibold mb-5 text-white text-base">
              Hubungi Kami
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Mail size={18} className="mt-0.5 flex-shrink-0 text-primary" />
                <span className="text-gray-400">info@akademivoli.com</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone
                  size={18}
                  className="mt-0.5 flex-shrink-0 text-primary"
                />
                <span className="text-gray-400">+62 812-3456-7890</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="mt-0.5 flex-shrink-0 text-primary"
                />
                <span className="text-gray-400">Jakarta, Indonesia</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8">
          <p className="text-center text-gray-500 text-sm">
            © {currentYear} Akademi Voli Online. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
