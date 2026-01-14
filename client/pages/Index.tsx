import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Play, BookOpen, TrendingUp, ArrowRight, X } from "lucide-react";

export default function Index() {
  const [selectedVideo, setSelectedVideo] = useState<any>(null);

  const features = [
    {
      icon: Play,
      title: "Video Berkualitas HD",
      description: "Tutorial video dengan kualitas tinggi yang mudah dipahami dan diikuti.",
    },
    {
      icon: BookOpen,
      title: "Materi Terstruktur",
      description: "Pembelajaran bertahap dari pemula hingga mahir dengan struktur yang jelas.",
    },
    {
      icon: TrendingUp,
      title: "Tracking Progress",
      description: "Pantau perkembangan belajar Anda dengan sistem tracking yang akurat.",
    },
  ];

  const videos = [
    {
      id: 1,
      title: "Pengenalan Dasar Voli - Aturan dan Posisi",
      duration: "12:30",
      level: "Pemula",
      youtubeId: "j6pG5qgZGsE",
      image: "https://img.youtube.com/vi/j6pG5qgZGsE/hqdefault.jpg",
    },
    {
      id: 2,
      title: "Teknik Passing Bawah (Underhand Pass)",
      duration: "15:45",
      level: "Pemula",
      youtubeId: "fdPuQSjmoss",
      image: "https://img.youtube.com/vi/fdPuQSjmoss/hqdefault.jpg",
    },
    {
      id: 3,
      title: "Teknik Passing Atas (Overhead Pass)",
      duration: "14:20",
      level: "Pemula",
      youtubeId: "H56KrhkTIeY",
      image: "https://img.youtube.com/vi/H56KrhkTIeY/hqdefault.jpg",
    },
    {
      id: 4,
      title: "Stance dan Footwork Dasar",
      duration: "10:15",
      level: "Pemula",
      youtubeId: "lEkr3qgIDlI",
      image: "https://img.youtube.com/vi/lEkr3qgIDlI/hqdefault.jpg",
    },
    {
      id: 5,
      title: "Teknik Servis Atas (Overhand Serve)",
      duration: "18:30",
      level: "Menengah",
      youtubeId: "NArMrBA-lLA",
      image: "https://img.youtube.com/vi/NArMrBA-lLA/hqdefault.jpg",
    },
    {
      id: 6,
      title: "Dasar-Dasar Smash/Spike",
      duration: "20:15",
      level: "Menengah",
      youtubeId: "V215bLsLKIE",
      image: "https://img.youtube.com/vi/V215bLsLKIE/hqdefault.jpg",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative w-full h-[550px] md:h-[650px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.pexels.com/photos/6203522/pexels-photo-6203522.jpeg?auto=compress&cs=tinysrgb&w=1920" 
            alt="Atlet Voli Profesional" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-blue-900/80 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-blue-900/40 via-transparent to-blue-900/80"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold mb-6 leading-tight drop-shadow-2xl">
            Platform Belajar Voli Terbaik <br />
            <span className="text-blue-400">di Indonesia</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-blue-50/90 max-w-2xl mx-auto leading-relaxed mb-10 drop-shadow-md">
            Tingkatkan skill voli Anda dengan tutorial video HD, materi
            terstruktur, dan tracking progress yang akurat.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <Link to="/video-tutorial">
              <Button className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-7 text-lg rounded-full transition-all hover:scale-105 shadow-xl font-bold">
                Mulai Belajar Sekarang <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/materi">
              <Button variant="outline" className="border-white/30 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 px-10 py-7 text-lg rounded-full transition-all font-bold">
                Lihat Materi
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-16">Mengapa Memilih Kami?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-3xl p-10 hover:shadow-2xl transition-all group text-center">
                <div className="flex justify-center mb-8">
                  <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white">
                    <feature.icon size={32} />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Videos Section */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Koleksi Video Terbaru</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {videos.map((video) => (
              <div
                key={video.id}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer group"
                onClick={() => setSelectedVideo(video)}
              >
                <div className="relative aspect-video">
                  <img src={video.image} alt={video.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
                       <Play fill="#2563eb" className="text-blue-600 ml-1" size={24} />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">{video.level}</span>
                  <h3 className="font-bold text-lg line-clamp-2 mt-2">{video.title}</h3>
                  <p className="text-gray-400 text-sm mt-2">{video.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Modal Player */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-blue-950/90 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-[32px] shadow-2xl max-w-4xl w-full overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold truncate pr-4">{selectedVideo.title}</h2>
              <button onClick={() => setSelectedVideo(null)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <div className="bg-black aspect-video relative">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube.com/embed/${selectedVideo.youtubeId}?autoplay=1`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>

            <div className="p-8 flex justify-between items-center bg-gray-50">
              <div className="flex gap-4">
                <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-xl font-bold">{selectedVideo.level}</span>
                <span className="bg-gray-200 text-gray-700 px-4 py-2 rounded-xl font-bold">{selectedVideo.duration}</span>
              </div>
              <Button onClick={() => setSelectedVideo(null)} className="bg-blue-600 px-8 py-4 rounded-xl font-bold">TUTUP</Button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}