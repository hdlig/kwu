import React, { useState } from "react";
import Layout from "@/components/layout/Layout";
import { BookOpen, Clock, ArrowLeft, PlayCircle, CheckCircle, FileText } from "lucide-react";

export default function Materi() {
  // State untuk mengontrol navigasi
  const [selectedCourse, setSelectedCourse] = useState<any>(null);
  const [selectedLesson, setSelectedLesson] = useState<any>(null);

  const courses = [
    // Level Pemula
    {
      id: 1,
      title: "Fundamental Bola Voli",
      level: "Pemula",
      description: "Pelajari dasar-dasar permainan voli, aturan, posisi pemain, dan persiapan fisik yang diperlukan.",
      modules: 5,
      duration: "55 menit",
      progress: 0,
      icon: "📘",
      lessons: [
        { title: "Sejarah dan Asal Mula Voli", duration: "8 menit", youtubeId: "btchESOAkOo" },
        { title: "Peraturan Dasar Permainan", duration: "12 menit", youtubeId: "j6pG5qgZGsE" },
        { title: "Posisi Pemain dan Tugas Masing-Masing", duration: "10 menit", youtubeId: "59sNjtz--U8" },
        { title: "Lapangan dan Perlengkapan", duration: "7 menit", youtubeId: "3uQtEhv8j9U" },
        { title: "Persiapan Fisik dan Stretching", duration: "18 menit", youtubeId: "rINUn4mNaAo" },
      ],
    },
    {
      id: 2,
      title: "Teknik Passing",
      level: "Pemula",
      description: "Kuasai teknik passing bawah dan atas dengan benar. Fundamental penting untuk semua posisi pemain.",
      modules: 4,
      duration: "55 menit",
      progress: 0,
      icon: "🎾",
      lessons: [
        { title: "Pengenalan Passing Bawah", duration: "10 menit", youtubeId: "V8sDptPxdV0" },
        { title: "Teknik Gerakan Passing Bawah", duration: "15 menit", youtubeId: "jXoEqxm-WEg" },
        { title: "Pengenalan Passing Atas", duration: "10 menit", youtubeId: "KO7dfzTy01k" },
        { title: "Teknik Gerakan Passing Atas", duration: "20 menit", youtubeId: "H56KrhkTIeY" },
      ],
    },
    {
      id: 3,
      title: "Stance dan Footwork",
      level: "Pemula",
      description: "Posisi berdiri dan gerakan kaki yang optimal untuk mengembangkan semua teknik dalam voli.",
      modules: 3,
      duration: "42 menit",
      progress: 0,
      icon: "🏃",
      lessons: [
        { title: "Stance Dasar Voli", duration: "12 menit", youtubeId: "lEkr3qgIDlI" },
        { title: "Gerakan Lateral dan Maju Mundur", duration: "15 menit", youtubeId: "6mU7e-H_vNo" },
        { title: "Koordinasi Footwork dengan Gerakan Tangan", duration: "15 menit", youtubeId: "k_U89XF4UuA" },
      ],
    },
    // Level Menengah
    {
      id: 4,
      title: "Servis & Setting Advanced",
      level: "Menengah",
      description: "Tingkatkan kemampuan servis atas dan setting untuk memberikan umpan berkualitas kepada spiker.",
      modules: 4,
      duration: "1 jam 10 menit",
      progress: 0,
      icon: "⚡",
      lessons: [
        { title: "Teknik Servis Atas (Overhand)", duration: "15 menit", youtubeId: "RfvRMWFcdUs" },
        { title: "Akurasi dan Power Servis", duration: "18 menit", youtubeId: "Y8WO5ZUzfSg" },
        { title: "Teknik Setting (Umpan) untuk Spiker", duration: "20 menit", youtubeId: "WpfcVZTvKL4" },
        { title: "Variasi Arah Umpan", duration: "17 menit", youtubeId: "W7CGL_7xRJA" },
      ],
    },
    {
      id: 5,
      title: "Spike & Blocking Dasar",
      level: "Menengah",
      description: "Belajar cara melakukan serangan (smash) dan pertahanan di depan net (blocking) secara efektif.",
      modules: 4,
      duration: "1 jam 5 menit",
      progress: 0,
      icon: "💪",
      lessons: [
        { title: "Teknik Dasar Spike (Smash)", duration: "20 menit", youtubeId: "taH6Ybjr_9Y" },
        { title: "Timing dan Footwork Spike", duration: "15 menit", youtubeId: "Oa6BahMhwQA" },
        { title: "Teknik Dasar Blocking", duration: "15 menit", youtubeId: "qCJJjiKk7tE" },
        { title: "Posisi Tangan saat Blok", duration: "15 menit", youtubeId: "N47U9caYkZs" },
      ],
    },
    {
      id: 6,
      title: "Defense dan Digging",
      level: "Menengah",
      description: "Kuasai cara mengambil bola smash lawan agar tidak menyentuh lantai (Digging).",
      modules: 3,
      duration: "50 menit",
      progress: 0,
      icon: "🛡️",
      lessons: [
        { title: "Posisi Bertahan (Ready Position)", duration: "15 menit", youtubeId: "IGfj8k9QjwI" },
        { title: "Teknik Digging Bola Kencang", duration: "18 menit", youtubeId: "iYcUAYP14yM" },
        { title: "Gerakan Reaksi Cepat", duration: "17 menit", youtubeId: "HtTuI_iDifA" },
      ],
    },
    // Level Mahir
    {
      id: 7,
      title: "Servis Jump & Variasi Mahir",
      level: "Mahir",
      description: "Kuasai servis tingkat lanjut dengan lompatan untuk kecepatan, power, dan akurasi maksimal.",
      modules: 4,
      duration: "1 jam 20 menit",
      progress: 0,
      icon: "🏆",
      lessons: [
        { title: "Jump Serve - Teknik Dasar", duration: "20 menit", youtubeId: "IlbwrF6un8E" },
        { title: "Power Generation dan Timing", duration: "20 menit", youtubeId: "eg0Yx8VI-ek" },
        { title: "Variasi Jump Float Serve", duration: "20 menit", youtubeId: "XKC-1VZWiXc" },
        { title: "Analisis Target Servis", duration: "20 menit", youtubeId: "ImnjFcZDMlE" },
      ],
    },
    {
      id: 8,
      title: "Strategi Quick Attack",
      level: "Mahir",
      description: "Mempelajari serangan cepat (Quick/C-Quick) untuk mengelabui blocker lawan.",
      modules: 3,
      duration: "1 jam",
      progress: 0,
      icon: "🔥",
      lessons: [
        { title: "Konsep Serangan Cepat (Quick)", duration: "20 menit", youtubeId: "r246EXYeVpc" },
        { title: "Chemistry Setter dan Middle Blocker", duration: "20 menit", youtubeId: "MwCyKLSDLLQ" },
        { title: "Membaca Celah Blocker Lawan", duration: "20 menit", youtubeId: "xNQFEUFPJM8" },
      ],
    },
    {
      id: 9,
      title: "Sistem Pertahanan Tim (6-2 / 5-1)",
      level: "Mahir",
      description: "Memahami sistem rotasi dan formasi tim profesional dalam pertandingan resmi.",
      modules: 3,
      duration: "1 jam 15 menit",
      progress: 0,
      icon: "♟️",
      lessons: [
        { title: "Rotasi Modern 5-1", duration: "25 menit", youtubeId: "n997IBZItOU" },
        { title: "Strategi Counter Attack", duration: "25 menit", youtubeId: "DtviQ0J4ogk" },
        { title: "Komunikasi dan Transisi Game", duration: "25 menit", youtubeId: "vC806Xf_y4o" },
      ],
    },
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Pemula": return "bg-blue-100 text-blue-600";
      case "Menengah": return "bg-orange-100 text-orange-600";
      case "Mahir": return "bg-red-100 text-red-600";
      default: return "bg-gray-100 text-gray-600";
    }
  };

  const getBorderHoverColor = (level: string) => {
    switch (level) {
      case "Pemula": return "hover:border-blue-400";
      case "Menengah": return "hover:border-orange-400";
      case "Mahir": return "hover:border-red-400";
      default: return "hover:border-gray-400";
    }
  };

  // --- TAMPILAN DETAIL MATERI ---
  if (selectedCourse) {
    const activeLesson = selectedLesson || selectedCourse.lessons[0];

    return (
      <Layout>
        <div className="min-h-screen bg-gray-50 pb-12">
          <div className="bg-white border-b sticky top-0 z-20 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
              <button 
                onClick={() => { setSelectedCourse(null); setSelectedLesson(null); }}
                className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors font-medium"
              >
                <ArrowLeft size={20} />
                <span>Kembali ke Daftar</span>
              </button>
              <div className={`px-3 py-1 rounded-full text-xs font-bold ${getLevelColor(selectedCourse.level)}`}>
                {selectedCourse.level}
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {/* VIDEO PLAYER */}
              <div className="bg-black aspect-video rounded-2xl shadow-xl overflow-hidden relative">
                {activeLesson.youtubeId ? (
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${activeLesson.youtubeId}`}
                    title={activeLesson.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-white">
                    <PlayCircle size={64} className="text-gray-500" />
                    <p className="mt-4">Video tidak tersedia</p>
                  </div>
                )}
              </div>

              <div className="bg-white rounded-2xl p-6 sm:p-10 shadow-sm border border-gray-100">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{activeLesson.title}</h1>
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-8 border-b pb-6">
                  <span className="flex items-center gap-1.5"><Clock size={16}/> {activeLesson.duration}</span>
                  <span className="flex items-center gap-1.5"><FileText size={16}/> Materi Terverifikasi</span>
                </div>

                <article className="prose prose-blue max-w-none text-gray-700 leading-relaxed">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Deskripsi Pembelajaran</h3>
                  <p>Dalam modul <strong>{selectedCourse.title}</strong> sesi ini, kita akan mempelajari materi mengenai <strong>{activeLesson.title}</strong>.</p>
                  <p className="mt-4">Saksikan video di atas secara seksama dan praktikkan teknik-teknik yang diajarkan untuk meningkatkan skill Anda.</p>
                </article>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 sticky top-24">
                <div className="p-5 border-b bg-gray-50 rounded-t-2xl font-bold text-gray-900 flex justify-between items-center">
                  <span>Daftar Isi</span>
                  <span className="text-xs bg-gray-200 px-2 py-1 rounded-full font-normal">{selectedCourse.lessons.length} Bagian</span>
                </div>
                <div className="divide-y divide-gray-100 max-h-[60vh] overflow-y-auto">
                  {selectedCourse.lessons.map((lesson: any, idx: number) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedLesson(lesson)}
                      className={`w-full flex items-start gap-4 p-4 text-left transition-all ${
                        activeLesson.title === lesson.title ? "bg-blue-50 border-l-4 border-blue-600 shadow-inner" : "hover:bg-gray-50"
                      }`}
                    >
                      <div className={`mt-0.5 ${activeLesson.title === lesson.title ? "text-blue-600" : "text-gray-300"}`}>
                        <CheckCircle size={20} />
                      </div>
                      <div>
                        <p className={`text-sm font-bold ${activeLesson.title === lesson.title ? "text-blue-600" : "text-gray-900"}`}>
                          {idx + 1}. {lesson.title}
                        </p>
                        <p className="text-xs text-gray-400 mt-1 font-medium">{lesson.duration}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  // --- TAMPILAN DAFTAR UTAMA ---
  const renderLevelSection = (level: string, title: string, bgColor: string) => (
    <section className={`${bgColor} py-16`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-10">{title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses
            .filter((c) => c.level === level)
            .map((course) => (
              <div
                key={course.id}
                onClick={() => setSelectedCourse(course)}
                className={`bg-white rounded-xl p-7 border border-gray-200 transition-all duration-300 cursor-pointer group shadow-sm hover:shadow-2xl hover:-translate-y-1 ${getBorderHoverColor(course.level)}`}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="text-5xl">{course.icon}</div>
                  <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${getLevelColor(course.level)}`}>
                    {course.level}
                  </span>
                </div>
                <h3 className="font-bold text-xl text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {course.title}
                </h3>
                <p className="text-gray-500 text-sm mb-5 line-clamp-2">{course.description}</p>
                
                <div className="flex items-center gap-4 text-xs text-gray-400">
                  <div className="flex items-center gap-1">
                    <BookOpen size={14} />
                    {course.lessons.length} Pelajaran
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    {course.duration}
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );

  return (
    <Layout>
      {/* HERO SECTION WITH BACKGROUND */}
      <section className="relative h-[350px] flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1592656094267-764a45064507?auto=format&fit=crop&q=80&w=1920" 
          className="absolute inset-0 w-full h-full object-cover"
          alt="Latar Belakang Voli"
        />
        <div className="absolute inset-0 bg-blue-900/60 backdrop-blur-sm"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4 uppercase tracking-tight shadow-sm">
            Pusat Materi Pelatihan
          </h1>
          <p className="text-lg text-blue-50 max-w-2xl mx-auto font-medium">
            Pilih paket materi sesuai tingkat keahlianmu dan mulailah berlatih dengan instruktur profesional.
          </p>
        </div>
      </section>

      {renderLevelSection("Pemula", "Level Pemula", "bg-white")}
      {renderLevelSection("Menengah", "Level Menengah", "bg-gray-50")}
      {renderLevelSection("Mahir", "Level Mahir", "bg-white")}
    </Layout>
  );
}