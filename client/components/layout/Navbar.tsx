import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 font-bold text-lg hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white text-sm font-bold">
              📚
            </div>
            <span className="text-gray-900">Go Voli</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-2">
            <Link
              to="/"
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                isActive("/")
                  ? "text-primary bg-blue-50"
                  : "text-gray-700 hover:text-primary hover:bg-gray-50"
              }`}
            >
              Beranda
            </Link>
            <Link
              to="/video-tutorial"
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                isActive("/video-tutorial")
                  ? "text-primary bg-blue-50"
                  : "text-gray-700 hover:text-primary hover:bg-gray-50"
              }`}
            >
              Video Tutorial
            </Link>
            <Link
              to="/materi"
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                isActive("/materi")
                  ? "text-primary bg-blue-50"
                  : "text-gray-700 hover:text-primary hover:bg-gray-50"
              }`}
            >
              Materi
            </Link>
            <Link
              to="/profile"
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                isActive("/profile")
                  ? "text-primary bg-blue-50"
                  : "text-gray-700 hover:text-primary hover:bg-gray-50"
              }`}
            >
              Profil
            </Link>
          </div>

          {/* Sign Up Button */}
          <Button className="bg-primary hover:bg-blue-700 text-white px-6 py-2 font-semibold rounded-lg transition-all hover:shadow-md">
            Sign Up
          </Button>
        </div>
      </div>
    </nav>
  );
}
