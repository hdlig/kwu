import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Camera, LogOut, ChevronRight } from "lucide-react";

export default function Profile() {
  const menuItems = [
    { label: "Nama Lengkap", value: "Atlet Voli" },
    { label: "Email", value: "atlet@akademivoli.com" },
    { label: "No. Telepon", value: "+62 812-3456-7890" },
    { label: "Tanggal Bergabung", value: "6 Januari 2026" },
  ];

  return (
    <Layout>
      {/* Profile Header */}
      <section className="bg-gradient-to-b from-white via-white to-blue-50 py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900">
            Profil Saya
          </h1>
          <p className="text-gray-600 mt-2">
            Kelola informasi akun dan pengaturan pembelajaran Anda
          </p>
        </div>
      </section>

      {/* Profile Content */}
      <section className="bg-gray-50 min-h-screen py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* User Card */}
          <div className="bg-white rounded-2xl shadow-sm p-8 mb-8 border border-gray-100">
            <div className="text-center mb-8">
              <div className="relative inline-block mb-6">
                <div className="w-28 h-28 bg-gradient-to-br from-primary to-blue-700 rounded-full flex items-center justify-center text-white text-5xl font-bold mx-auto shadow-lg">
                  A
                </div>
                <button className="absolute bottom-0 right-0 bg-primary text-white p-3 rounded-full hover:bg-blue-700 transition-all hover:shadow-lg shadow-md">
                  <Camera size={20} />
                </button>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-1">
                Atlet Voli
              </h2>
              <p className="text-gray-600 text-base">
                Member sejak 6 Januari 2026
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 py-8 border-t border-b border-gray-200">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-1">0</div>
                <div className="text-sm font-medium text-gray-600">
                  Video Selesai
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-1">12</div>
                <div className="text-sm font-medium text-gray-600">
                  Total Video
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-600 mb-1">
                  0%
                </div>
                <div className="text-sm font-medium text-gray-600">
                  Progress
                </div>
              </div>
            </div>

            <div className="pt-8 flex gap-3">
              <Button className="flex-1 bg-primary hover:bg-blue-700 text-white py-3 font-semibold rounded-lg transition-all hover:shadow-lg">
                Edit Profil
              </Button>
              <Button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-900 flex items-center justify-center gap-2 py-3 font-semibold rounded-lg transition-all">
                <LogOut size={20} />
                Logout
              </Button>
            </div>
          </div>

          {/* Account Settings */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
            <div className="px-8 py-5 border-b border-gray-200 bg-gray-50">
              <h3 className="font-semibold text-lg text-gray-900">
                Informasi Akun
              </h3>
            </div>
            <div className="divide-y divide-gray-200">
              {menuItems.map((item, index) => (
                <div
                  key={index}
                  className="px-8 py-5 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer group"
                >
                  <div>
                    <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1">
                      {item.label}
                    </p>
                    <p className="text-gray-900 font-medium text-base">
                      {item.value}
                    </p>
                  </div>
                  <ChevronRight
                    size={20}
                    className="text-gray-400 group-hover:text-primary transition-colors"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
