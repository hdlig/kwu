import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Play, Search, X } from "lucide-react";

export default function VideoTutorial() {
  const [activeLevel, setActiveLevel] = useState("Semua Level");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVideo, setSelectedVideo] = useState<any>(null);

  const levels = ["Semua Level", "Pemula", "Menengah", "Mahir"];

  const allVideos = [
    // Pemula Level
    {
      id: 1,
      title: "Pengenalan Dasar Voli - Aturan dan Posisi",
      duration: "12:30",
      level: "Pemula",
      image: "https://img.youtube.com/vi/j6pG5qgZGsE/hqdefault.jpg",
      youtubeId: "j6pG5qgZGsE",
      description:
        "Pelajari dasar-dasar peraturan voli dan posisi pemain di lapangan",
    },
    {
      id: 2,
      title: "Teknik Passing Bawah (Underhand Pass)",
      duration: "15:45",
      level: "Pemula",
      image: "https://img.youtube.com/vi/fdPuQSjmoss/hqdefault.jpg",
      youtubeId: "fdPuQSjmoss",
      description:
        "Kuasai teknik passing bawah yang merupakan fundamental voli",
    },
    {
      id: 3,
      title: "Teknik Passing Atas (Overhead Pass)",
      duration: "14:20",
      level: "Pemula",
      image: "https://img.youtube.com/vi/H56KrhkTIeY/hqdefault.jpg",
      youtubeId: "H56KrhkTIeY",
      description:
        "Pelajari cara melakukan passing atas dengan posisi dan gerakan yang benar",
    },
    {
      id: 4,
      title: "Stance dan Footwork Dasar",
      duration: "10:15",
      level: "Pemula",
      image: "https://img.youtube.com/vi/lEkr3qgIDlI/hqdefault.jpg",
      youtubeId: "lEkr3qgIDlI",
      description:
        "Posisi berdiri dan gerakan kaki yang optimal untuk semua teknik voli",
    },
    {
      id: 5,
      title: "Cara Bermain Voli Aman",
      duration: "13:50",
      level: "Pemula",
      image: "https://img.youtube.com/vi/n997IBZItOU/hqdefault.jpg",
      youtubeId: "n997IBZItOU",
      description:
        "Tips keamanan dan cara menghindari cedera saat bermain voli",
    },
    {
      id: 6,
      title: "Koordinasi dan Timing Permainan",
      duration: "16:30",
      level: "Pemula",
      image: "https://img.youtube.com/vi/TbAIDXLovvY/hqdefault.jpg",
      youtubeId: "TbAIDXLovvY",
      description:
        "Pelajari koordinasi tim dan timing yang tepat dalam setiap gerakan",
    },
    // Menengah Level
    {
      id: 7,
      title: "Teknik Servis Atas (Overhand Serve)",
      duration: "18:30",
      level: "Menengah",
      image: "https://img.youtube.com/vi/NArMrBA-lLA/hqdefault.jpg",
      youtubeId: "NArMrBA-lLA",
      description:
        "Kuasai servis atas yang kuat dan akurat untuk memenangkan poin",
    },
    {
      id: 8,
      title: "Meningkatkan Kualitas Set/Umpan",
      duration: "16:40",
      level: "Menengah",
      image: "https://img.youtube.com/vi/WpfcVZTvKL4/hqdefault.jpg",
      youtubeId: "WpfcVZTvKL4",
      description:
        "Teknik setting yang sempurna untuk memberikan umpan berkualitas",
    },
    {
      id: 9,
      title: "Dasar-Dasar Smash/Spike",
      duration: "20:15",
      level: "Menengah",
      image: "https://img.youtube.com/vi/V215bLsLKIE/hqdefault.jpg",
      youtubeId: "V215bLsLKIE",
      description:
        "Pelajari teknik spike yang efektif untuk serangan yang telak",
    },
    {
      id: 10,
      title: "Teknik Blocking Dasar",
      duration: "17:20",
      level: "Menengah",
      image: "https://img.youtube.com/vi/PZhOr-Ueo_g/hqdefault.jpg",
      youtubeId: "PZhOr-Ueo_g",
      description:
        "Cara melakukan blocking yang tepat untuk menghalau serangan lawan",
    },
    {
      id: 11,
      title: "Defense dan Digging Intermediate",
      duration: "19:45",
      level: "Menengah",
      image: "https://img.youtube.com/vi/IGfj8k9QjwI/hqdefault.jpg",
      youtubeId: "IGfj8k9QjwI",
      description: "Posisi defense dan teknik digging untuk menyelamatkan bola",
    },
    {
      id: 12,
      title: "Rotasi dan Formasi Tim Dasar",
      duration: "15:30",
      level: "Menengah",
      image: "https://img.youtube.com/vi/0tnvM0UUY4w/hqdefault.jpg",
      youtubeId: "0tnvM0UUY4w",
      description:
        "Memahami sistem rotasi dan formasi yang baik dalam pertandingan",
    },
    // Mahir Level
    {
      id: 13,
      title: "Servis Jump dan Advanced Serve",
      duration: "22:15",
      level: "Mahir",
      image: "https://img.youtube.com/vi/IlbwrF6un8E/hqdefault.jpg",
      youtubeId: "IlbwrF6un8E",
      description:
        "Servis tingkat lanjut dengan lompatan untuk kecepatan dan power maksimal",
    },
    {
      id: 14,
      title: "Quick Attack dan Tempo Play",
      duration: "19:50",
      level: "Mahir",
      image: "https://img.youtube.com/vi/r246EXYeVpc/hqdefault.jpg",
      youtubeId: "r246EXYeVpc",
      description: "Serangan cepat dan tempo play untuk memenangkan ralian",
    },
    {
      id: 15,
      title: "Advanced Defensive Strategies",
      duration: "21:30",
      level: "Mahir",
      image: "https://img.youtube.com/vi/UU2LwbnOphY/hqdefault.jpg",
      youtubeId: "UU2LwbnOphY",
      description:
        "Strategi defense profesional untuk pertandingan tingkat kompetisi",
    },
    {
      id: 16,
      title: "Blocking dan Coverage Sistem",
      duration: "20:45",
      level: "Mahir",
      image: "https://img.youtube.com/vi/xP9O_PaxZcc/hqdefault.jpg",
      youtubeId: "xP9O_PaxZcc",
      description: "Sistem blocking dan coverage untuk pertahanan yang solid",
    },
    {
      id: 17,
      title: "Mental Game dan Psikologi Voli",
      duration: "18:20",
      level: "Mahir",
      image: "https://img.youtube.com/vi/-tphoV8xlUE/hqdefault.jpg",
      youtubeId: "-tphoV8xlUE",
      description: "Aspek mental dan psikologi dalam bermain voli profesional",
    },
    {
      id: 18,
      title: "Analisis dan Strategi Lawan",
      duration: "23:15",
      level: "Mahir",
      image: "https://img.youtube.com/vi/BOBZ00XIKz0/hqdefault.jpg",
      youtubeId: "BOBZ00XIKz0",
      description:
        "Cara menganalisis kekuatan dan kelemahan lawan untuk taktik yang tepat",
    },
  ];

  const filteredVideos = allVideos.filter((video) => {
    const matchLevel =
      activeLevel === "Semua Level" || video.level === activeLevel;
    const matchSearch = video.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchLevel && matchSearch;
  });

  const getLevelBadgeColor = (level: string) => {
    switch (level) {
      case "Pemula":
        return "bg-blue-50 text-primary";
      case "Menengah":
        return "bg-orange-50 text-orange-600";
      case "Mahir":
        return "bg-red-50 text-red-600";
      default:
        return "bg-gray-50 text-gray-600";
    }
  };

  return (
    <Layout>
      {/* Progress Card */}
      <section className="bg-white py-10 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary via-blue-600 to-blue-700 rounded-2xl p-10 text-white shadow-lg">
            <div className="flex items-start justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold mb-2">Progress Pelatihan</h2>
                <p className="text-blue-100 text-lg">
                  Pantau perkembangan belajar Anda
                </p>
              </div>
              <div className="text-5xl">🏆</div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-8">
              <div>
                <div className="text-4xl font-bold">0</div>
                <div className="text-blue-100 mt-1">Video Selesai</div>
              </div>
              <div>
                <div className="text-4xl font-bold">18</div>
                <div className="text-blue-100 mt-1">Total Video</div>
              </div>
              <div className="hidden md:block">
                <div className="text-4xl font-bold">0%</div>
                <div className="text-blue-100 mt-1">Completion</div>
              </div>
            </div>

            <div className="bg-white bg-opacity-20 rounded-full h-3">
              <div className="bg-white rounded-full h-3 w-0 transition-all duration-500"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter and Search Area */}
      <section className="bg-gray-50 py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Filter Level (Di Atas) */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <span className="text-sm font-bold text-gray-700">
              Filter Berdasarkan Level:
            </span>
            <div className="flex gap-3 flex-wrap">
              {levels.map((level) => (
                <Button
                  key={level}
                  onClick={() => setActiveLevel(level)}
                  className={`text-sm font-medium px-6 py-2 rounded-xl transition-all ${
                    activeLevel === level
                      ? "bg-primary text-white shadow-lg hover:bg-blue-700"
                      : "bg-white text-gray-700 border border-gray-200 hover:border-primary hover:text-primary hover:bg-blue-50"
                  }`}
                >
                  {level}
                </Button>
              ))}
            </div>
          </div>

          {/* Search Bar dengan Ikon (Di Bawah Level) */}
          <div className="max-w-3xl">
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">
                <Search size={22} />
              </div>
              <input
                type="text"
                placeholder="Cari judul video tutorial..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-800"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Videos Grid */}
      <section className="bg-white py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              {activeLevel === "Semua Level"
                ? "Semua Video"
                : `Video Level ${activeLevel}`}
            </h2>
            <span className="inline-flex items-center bg-blue-50 text-primary px-4 py-2 rounded-lg font-semibold text-sm">
              {filteredVideos.length} video tersedia
            </span>
          </div>

          {filteredVideos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {filteredVideos.map((video) => (
                <div
                  key={video.id}
                  className="rounded-3xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer group"
                  onClick={() => setSelectedVideo(video)}
                >
                  <div className="relative overflow-hidden aspect-video bg-gray-900">
                    <img
                      src={video.image}
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl scale-75 group-hover:scale-100 transition-transform duration-300">
                        <Play fill="#2563eb" size={32} className="ml-1 text-primary" />
                      </div>
                    </div>
                    <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-xl font-bold">
                      {video.duration}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="mb-4">
                      <span
                        className={`text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest ${getLevelBadgeColor(
                          video.level
                        )}`}
                      >
                        {video.level}
                      </span>
                    </div>
                    <h3 className="font-bold text-gray-900 text-lg line-clamp-2 leading-snug group-hover:text-primary transition-colors">
                      {video.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-gray-50 rounded-[2rem] border-2 border-dashed border-gray-200">
              <Search size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500 text-xl font-medium">
                Video tidak ditemukan.
              </p>
              <p className="text-gray-400 mt-2">Coba kata kunci pencarian lain.</p>
            </div>
          )}
        </div>
      </section>

      {/* Video Player Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-blue-950/90 backdrop-blur-md flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-[2.5rem] shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-8 border-b border-gray-100 bg-white">
              <h2 className="text-2xl font-black text-gray-900 line-clamp-1 pr-8">
                {selectedVideo.title}
              </h2>
              <button
                onClick={() => setSelectedVideo(null)}
                className="p-3 bg-gray-100 hover:bg-red-50 hover:text-red-500 rounded-2xl transition-all flex-shrink-0"
              >
                <X size={24} />
              </button>
            </div>

            {/* Content Area */}
            <div className="overflow-y-auto">
              {/* Video Player */}
              <div className="bg-black aspect-video w-full">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${selectedVideo.youtubeId}?autoplay=1&rel=0`}
                  title={selectedVideo.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>

              {/* Video Details */}
              <div className="p-10 space-y-6">
                <div className="flex flex-wrap items-center gap-4">
                  <span className={`text-sm font-black px-6 py-2 rounded-2xl ${getLevelBadgeColor(selectedVideo.level)}`}>
                    {selectedVideo.level}
                  </span>
                  <span className="text-gray-500 font-bold flex items-center gap-2">
                    <Play size={18} />
                    {selectedVideo.duration}
                  </span>
                </div>

                <div className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100">
                  <h3 className="font-black text-gray-900 text-lg mb-4 uppercase tracking-wider">
                    Deskripsi Pelatihan
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-lg font-medium">
                    {selectedVideo.description}
                  </p>
                </div>

                <Button
                  onClick={() => setSelectedVideo(null)}
                  className="w-full bg-primary hover:bg-blue-700 text-white py-8 rounded-[1.5rem] font-black text-xl shadow-xl shadow-blue-200"
                >
                  TUTUP VIDEO
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}