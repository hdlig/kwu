import Layout from "@/components/layout/Layout";
import { Medal, TrendingUp } from "lucide-react";

export default function Leaderboard() {
  const leaderboardData = [
    {
      rank: 1,
      name: "Ahmad Wijaya",
      videos: 12,
      progress: 100,
      points: 1250,
    },
    {
      rank: 2,
      name: "Siti Nurhaliza",
      videos: 10,
      progress: 85,
      points: 1050,
    },
    {
      rank: 3,
      name: "Budi Santoso",
      videos: 9,
      progress: 75,
      points: 950,
    },
    {
      rank: 4,
      name: "Dewi Lestari",
      videos: 8,
      progress: 67,
      points: 850,
    },
    {
      rank: 5,
      name: "Roni Pratama",
      videos: 7,
      progress: 58,
      points: 750,
    },
    {
      rank: 6,
      name: "Rina Suryanto",
      videos: 6,
      progress: 50,
      points: 650,
    },
    {
      rank: 7,
      name: "Tommy Handoko",
      videos: 5,
      progress: 42,
      points: 550,
    },
    {
      rank: 8,
      name: "Lina Wijaya",
      videos: 4,
      progress: 33,
      points: 450,
    },
  ];

  const getMedalColor = (rank: number) => {
    switch (rank) {
      case 1:
        return "text-yellow-500";
      case 2:
        return "text-gray-400";
      case 3:
        return "text-orange-600";
      default:
        return "text-gray-400";
    }
  };

  return (
    <Layout>
      {/* Header */}
      <section className="bg-white py-12 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="text-primary" size={32} />
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Leaderboard
            </h1>
          </div>
          <p className="text-gray-600">
            Lihat peringkat peserta berdasarkan progres dan poin pembelajaran
          </p>
        </div>
      </section>

      {/* Leaderboard Table */}
      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg overflow-hidden shadow-md">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100 border-b">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 w-12">
                      Rank
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Nama Peserta
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                      Video Selesai
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                      Progress
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">
                      Poin
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {leaderboardData.map((user) => (
                    <tr
                      key={user.rank}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center">
                          {user.rank <= 3 ? (
                            <Medal
                              size={24}
                              className={getMedalColor(user.rank)}
                            />
                          ) : (
                            <span className="text-lg font-bold text-gray-600">
                              #{user.rank}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">
                          {user.name}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center text-gray-600">
                        {user.videos}/12
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="flex-grow bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-primary rounded-full h-2"
                              style={{ width: `${user.progress}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium text-gray-600 w-10 text-right">
                            {user.progress}%
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="text-lg font-bold text-primary">
                          {user.points}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
            Statistik Keseluruhan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 text-center">
              <div className="text-4xl font-bold text-primary mb-2">8</div>
              <div className="text-gray-700">Total Peserta Aktif</div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">45</div>
              <div className="text-gray-700">Total Video Ditonton</div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">
                6,250
              </div>
              <div className="text-gray-700">Total Poin Diraih</div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
