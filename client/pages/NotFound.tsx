import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center px-4">
          <div className="text-6xl font-bold text-gray-300 mb-4">404</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Halaman Tidak Ditemukan
          </h1>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Maaf, halaman yang Anda cari tidak ditemukan. Coba kembali ke
            beranda atau jelajahi halaman lain.
          </p>
          <Link to="/">
            <Button className="bg-primary hover:bg-blue-700 text-white flex items-center gap-2 mx-auto">
              <Home size={20} />
              Kembali ke Beranda
            </Button>
          </Link>
        </div>
      </div>
    </Layout>
  );
}
