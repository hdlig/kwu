import { useParams, useNavigate } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Play, Clock, BarChart3 } from "lucide-react";

export default function VideoWatch() {
  const { videoId } = useParams();
  const navigate = useNavigate();

  // Video data - same as in VideoTutorial
  const allVideos = [
    {
      id: 1,
      title: "Pengenalan Dasar Voli - Aturan dan Posisi",
      duration: "12:30",
      level: "Pemula",
      image: "https://img.youtube.com/vi/j6pG5qgZGsE/maxresdefault.jpg",
      youtubeId: "j6pG5qgZGsE",
      description:
        "Pelajari dasar-dasar peraturan voli dan posisi pemain di lapangan",
    },
    {
      id: 2,
      title: "Teknik Passing Bawah (Underhand Pass)",
      duration: "15:45",
      level: "Pemula",
      image: "https://img.youtube.com/vi/fdPuQSjmoss/maxresdefault.jpg",
      youtubeId: "fdPuQSjmoss",
      description:
        "Kuasai teknik passing bawah yang merupakan fundamental voli",
    },
    {
      id: 3,
      title: "Teknik Passing Atas (Overhead Pass)",
      duration: "14:20",
      level: "Pemula",
      image: "https://img.youtube.com/vi/H56KrhkTIeY/maxresdefault.jpg",
      youtubeId: "H56KrhkTIeY",
      description:
        "Pelajari cara melakukan passing atas dengan posisi dan gerakan yang benar",
    },
    {
      id: 4,
      title: "Stance dan Footwork Dasar",
      duration: "10:15",
      level: "Pemula",
      image: "https://img.youtube.com/vi/lEkr3qgIDlI/maxresdefault.jpg",
      youtubeId: "lEkr3qgIDlI",
      description:
        "Posisi berdiri dan gerakan kaki yang optimal untuk semua teknik voli",
    },
    {
      id: 5,
      title: "Cara Bermain Voli Aman",
      duration: "13:50",
      level: "Pemula",
      image:
        "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=600&fit=crop",
      description:
        "Tips keamanan dan cara menghindari cedera saat bermain voli",
    },
    {
      id: 6,
      title: "Koordinasi dan Timing Permainan",
      duration: "16:30",
      level: "Pemula",
      image: "https://img.youtube.com/vi/TbAIDXLovvY/maxresdefault.jpg",
      youtubeId: "TbAIDXLovvY",
      description:
        "Pelajari koordinasi tim dan timing yang tepat dalam setiap gerakan",
    },
    {
      id: 7,
      title: "Teknik Servis Atas (Overhand Serve)",
      duration: "18:30",
      level: "Menengah",
      image:
        "https://images.unsplash.com/photo-1458576455063-ef0ee225eefb?w=800&h=600&fit=crop",
      description:
        "Kuasai servis atas yang kuat dan akurat untuk memenangkan poin",
    },
    {
      id: 8,
      title: "Meningkatkan Kualitas Set/Umpan",
      duration: "16:40",
      level: "Menengah",
      image:
        "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=600&fit=crop",
      description:
        "Teknik setting yang sempurna untuk memberikan umpan berkualitas",
    },
    {
      id: 9,
      title: "Dasar-Dasar Smash/Spike",
      duration: "20:15",
      level: "Menengah",
      image:
        "https://images.unsplash.com/photo-1577902019046-24c4f4f1bbf7?w=800&h=600&fit=crop",
      description:
        "Pelajari teknik spike yang efektif untuk serangan yang telak",
    },
    {
      id: 10,
      title: "Teknik Blocking Dasar",
      duration: "17:20",
      level: "Menengah",
      image:
        "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=600&fit=crop",
      description:
        "Cara melakukan blocking yang tepat untuk menghalau serangan lawan",
    },
    {
      id: 11,
      title: "Defense dan Digging Intermediate",
      duration: "19:45",
      level: "Menengah",
      image:
        "https://images.unsplash.com/photo-1458576455063-ef0ee225eefb?w=800&h=600&fit=crop",
      description: "Posisi defense dan teknik digging untuk menyelamatkan bola",
    },
    {
      id: 12,
      title: "Rotasi dan Formasi Tim Dasar",
      duration: "15:30",
      level: "Menengah",
      image:
        "https://images.unsplash.com/photo-1577902019046-24c4f4f1bbf7?w=800&h=600&fit=crop",
      description:
        "Memahami sistem rotasi dan formasi yang baik dalam pertandingan",
    },
    {
      id: 13,
      title: "Servis Jump dan Advanced Serve",
      duration: "22:15",
      level: "Mahir",
      image:
        "https://images.unsplash.com/photo-1458576455063-ef0ee225eefb?w=800&h=600&fit=crop",
      description:
        "Servis tingkat lanjut dengan lompatan untuk kecepatan dan power maksimal",
    },
    {
      id: 14,
      title: "Quick Attack dan Tempo Play",
      duration: "19:50",
      level: "Mahir",
      image:
        "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=600&fit=crop",
      description: "Serangan cepat dan tempo play untuk memenangkan ralian",
    },
    {
      id: 15,
      title: "Advanced Defensive Strategies",
      duration: "21:30",
      level: "Mahir",
      image:
        "https://images.unsplash.com/photo-1577902019046-24c4f4f1bbf7?w=800&h=600&fit=crop",
      description:
        "Strategi defense profesional untuk pertandingan tingkat kompetisi",
    },
    {
      id: 16,
      title: "Blocking dan Coverage Sistem",
      duration: "20:45",
      level: "Mahir",
      image:
        "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=600&fit=crop",
      description: "Sistem blocking dan coverage untuk pertahanan yang solid",
    },
    {
      id: 17,
      title: "Mental Game dan Psikologi Voli",
      duration: "18:20",
      level: "Mahir",
      image:
        "https://images.unsplash.com/photo-1458576455063-ef0ee225eefb?w=800&h=600&fit=crop",
      description: "Aspek mental dan psikologi dalam bermain voli profesional",
    },
    {
      id: 18,
      title: "Analisis dan Strategi Lawan",
      duration: "23:15",
      level: "Mahir",
      image:
        "https://images.unsplash.com/photo-1577902019046-24c4f4f1bbf7?w=800&h=600&fit=crop",
      description:
        "Cara menganalisis kekuatan dan kelemahan lawan untuk taktik yang tepat",
    },
  ];

  const currentVideo = allVideos.find((v) => v.id === parseInt(videoId || "1"));
  const currentIndex = allVideos.findIndex(
    (v) => v.id === parseInt(videoId || "1"),
  );
  const nextVideo =
    currentIndex < allVideos.length - 1 ? allVideos[currentIndex + 1] : null;

  const getLevelColor = (level: string) => {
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

  if (!currentVideo) {
    return (
      <Layout>
        <div className="min-h-screen bg-gray-50 py-12">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <p className="text-gray-600 text-lg">Video tidak ditemukan</p>
            <Button
              onClick={() => navigate("/video-tutorial")}
              className="mt-4 bg-primary hover:bg-blue-700 text-white"
            >
              Kembali ke Video Tutorial
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <button
            onClick={() => navigate("/video-tutorial")}
            className="flex items-center gap-2 text-primary hover:text-blue-700 mb-6 font-semibold"
          >
            <ChevronLeft size={20} />
            Kembali ke Video Tutorial
          </button>

          {/* Video Player */}
          <div className="bg-gray-900 rounded-2xl overflow-hidden mb-8 aspect-video">
            {currentVideo.youtubeId ? (
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${currentVideo.youtubeId}?autoplay=0&rel=0&modestbranding=1`}
                title={currentVideo.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            ) : (
              <div className="flex items-center justify-center relative group w-full h-full">
                <img
                  src={currentVideo.image}
                  alt={currentVideo.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-50 transition-all flex items-center justify-center cursor-pointer">
                  <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg">
                    <Play
                      fill="white"
                      size={50}
                      className="ml-2 text-primary"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Video Info */}
          <div className="bg-white rounded-2xl p-8 shadow-sm mb-8">
            <div className="mb-6">
              <div className="flex flex-wrap items-center gap-4 mb-4">
                <span
                  className={`text-sm font-semibold px-4 py-2 rounded-full ${getLevelColor(currentVideo.level)}`}
                >
                  {currentVideo.level}
                </span>
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock size={18} />
                  <span className="font-medium">{currentVideo.duration}</span>
                </div>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                {currentVideo.title}
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                {currentVideo.description}
              </p>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h3 className="font-semibold text-gray-900 mb-4 text-lg">
                Tentang Video Ini
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-6">
                <div>
                  <div className="text-sm text-gray-600 mb-1">Durasi</div>
                  <div className="font-semibold text-gray-900">
                    {currentVideo.duration}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-600 mb-1">Level</div>
                  <div className="font-semibold text-gray-900">
                    {currentVideo.level}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-600 mb-1">Status</div>
                  <div className="font-semibold text-gray-900">Tersedia</div>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <Button className="flex-1 bg-primary hover:bg-blue-700 text-white py-3 font-semibold rounded-lg">
                <Play size={20} />
                Tonton Sekarang
              </Button>
              <Button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-900 py-3 font-semibold rounded-lg">
                <BarChart3 size={20} />
                Tandai Selesai
              </Button>
            </div>
          </div>

          {/* Next Video Suggestion */}
          {nextVideo && (
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-6 text-lg">
                Video Berikutnya
              </h3>
              <div className="flex gap-6">
                <img
                  src={nextVideo.image}
                  alt={nextVideo.title}
                  className="w-32 h-24 rounded-lg object-cover flex-shrink-0"
                />
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 mb-2">
                    {nextVideo.title}
                  </h4>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full ${getLevelColor(nextVideo.level)}`}
                    >
                      {nextVideo.level}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={16} />
                      {nextVideo.duration}
                    </span>
                  </div>
                  <Button
                    onClick={() => navigate(`/video/${nextVideo.id}`)}
                    className="bg-primary hover:bg-blue-700 text-white"
                  >
                    Tonton Sekarang
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
