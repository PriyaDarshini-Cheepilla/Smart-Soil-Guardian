import { ArrowLeft, Calendar, MapPin, TrendingUp, Download } from 'lucide-react';

interface SoilReportsProps {
  onNavigate: (screen: string) => void;
}

export function SoilReports({ onNavigate }: SoilReportsProps) {
  const reports = [
    { id: 1, date: 'Nov 5, 2025', location: 'North Field', fertility: 75, soilType: 'Red Loamy' },
    { id: 2, date: 'Nov 1, 2025', location: 'South Field', fertility: 68, soilType: 'Clay' },
    { id: 3, date: 'Oct 28, 2025', location: 'East Field', fertility: 72, soilType: 'Red Loamy' },
    { id: 4, date: 'Oct 25, 2025', location: 'North Field', fertility: 70, soilType: 'Red Loamy' },
  ];

  const chartData = [70, 72, 68, 75];

  return (
    <div className="min-h-full bg-[#FAFAFA]">
      {/* Header */}
      <div className="bg-[#2E7D32] p-4 flex items-center gap-3">
        <button onClick={() => onNavigate('home')} className="text-white">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h2 className="text-white text-xl">My Soil Reports</h2>
          <p className="text-white/90 text-sm">మట్టి నివేదికలు</p>
        </div>
      </div>

      <div className="p-6">
        {/* Fertility Trend Chart */}
        <div className="bg-white rounded-2xl p-5 shadow-lg mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-gray-800">Fertility Trend</h3>
              <p className="text-sm text-gray-600">సారవంతత ధోరణి</p>
            </div>
            <div className="flex items-center gap-1 text-[#4CAF50]">
              <TrendingUp className="w-5 h-5" />
              <span className="text-sm">+5%</span>
            </div>
          </div>

          {/* Simple Bar Chart */}
          <div className="flex items-end justify-between gap-2 h-40">
            {chartData.map((value, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full bg-gradient-to-t from-[#2E7D32] to-[#4CAF50] rounded-t-lg relative" style={{ height: `${value}%` }}>
                  <span className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs text-gray-700">
                    {value}
                  </span>
                </div>
                <span className="text-xs text-gray-500">
                  {index === 0 ? 'Oct 25' : index === 1 ? 'Oct 28' : index === 2 ? 'Nov 1' : 'Nov 5'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Map Preview */}
        <div className="bg-white rounded-2xl p-5 shadow-lg mb-6">
          <div className="mb-3">
            <h3 className="text-gray-800">Test Locations</h3>
            <p className="text-sm text-gray-600">పరీక్ష స్థానాలు</p>
          </div>
          
          {/* Map Placeholder */}
          <div className="w-full h-40 bg-gradient-to-br from-[#8D6E63] to-[#A1887F] rounded-xl flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-8 left-12 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <div className="absolute top-16 right-16 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <div className="absolute bottom-12 left-20 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            </div>
            <div className="text-center text-white">
              <MapPin className="w-12 h-12 mx-auto mb-2 opacity-80" />
              <p className="text-sm">Offline Map Cached</p>
              <p className="text-xs opacity-80">ఆఫ్‌లైన్ మ్యాప్</p>
            </div>
          </div>
        </div>

        {/* Reports History */}
        <div className="space-y-3">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-gray-800">Report History</h3>
            <p className="text-sm text-gray-600">నివేదిక చరిత్ర</p>
          </div>

          {reports.map(report => (
            <div key={report.id} className="bg-white rounded-xl p-4 shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="text-gray-800 text-sm">{report.date}</p>
                    <p className="text-xs text-gray-500">{report.location}</p>
                  </div>
                </div>
                <button className="text-[#2E7D32]">
                  <Download className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#E8F5E9] rounded-lg p-2">
                  <p className="text-xs text-gray-600 mb-1">Fertility</p>
                  <div className="flex items-center gap-1">
                    <p className="text-gray-800">{report.fertility}/100</p>
                    {report.fertility > 70 && (
                      <TrendingUp className="w-4 h-4 text-[#4CAF50]" />
                    )}
                  </div>
                </div>
                <div className="bg-[#FFF3E0] rounded-lg p-2">
                  <p className="text-xs text-gray-600 mb-1">Soil Type</p>
                  <p className="text-gray-800 text-sm">{report.soilType}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Export All Button */}
        <button className="w-full bg-[#2E7D32] text-white py-4 rounded-xl mt-6 flex items-center justify-center gap-2 hover:bg-[#1B5E20] transition-colors active:scale-95">
          <Download className="w-5 h-5" />
          <div>
            <p>Export All Reports</p>
            <p className="text-sm opacity-90">అన్ని నివేదికలు ఎగుమతి చేయండి</p>
          </div>
        </button>
      </div>
    </div>
  );
}
