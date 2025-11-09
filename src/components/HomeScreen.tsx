import { Camera, Leaf, Calendar, BarChart3, CloudOff, TrendingUp } from 'lucide-react';

interface HomeScreenProps {
  onNavigate: (screen: string) => void;
}

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  return (
    <div className="p-6 bg-gradient-to-b from-[#2E7D32] to-[#4CAF50] min-h-full">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Leaf className="w-8 h-8 text-white" />
          <h1 className="text-white text-2xl">Smart Soil Guardian</h1>
        </div>
        <div className="flex items-center justify-center gap-2 text-white/90 text-sm">
          <CloudOff className="w-4 h-4" />
          <span>Offline Mode Active</span>
        </div>
      </div>

      {/* Weather Card */}
      <div className="bg-white/95 rounded-2xl p-4 mb-6 shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <div>
            <p className="text-gray-600 text-sm">Today's Weather</p>
            <p className="text-sm">నేటి వాతావరణం</p>
          </div>
          <div className="text-right">
            <p className="text-3xl">28°C</p>
            <p className="text-gray-600 text-sm">☀️ Sunny</p>
          </div>
        </div>

        {/* Fertility Score */}
        <div className="border-t border-gray-200 pt-4">
          <div className="flex justify-between items-center mb-2">
            <div>
              <p className="text-gray-700">Farm Fertility Score</p>
              <p className="text-sm text-gray-500">వ్యవసాయ సారవంత స్కోరు</p>
            </div>
            <div className="flex items-center gap-1 text-[#2E7D32]">
              <TrendingUp className="w-5 h-5" />
              <span className="text-xl">75/100</span>
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div className="bg-[#4CAF50] h-3 rounded-full" style={{ width: '75%' }}></div>
          </div>
        </div>
      </div>

      {/* Main Action Buttons */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <button
          onClick={() => onNavigate('soil')}
          className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all active:scale-95"
        >
          <div className="flex flex-col items-center gap-3">
            <div className="w-16 h-16 bg-[#8D6E63] rounded-full flex items-center justify-center">
              <Camera className="w-8 h-8 text-white" />
            </div>
            <div className="text-center">
              <p className="text-gray-800">Check Soil</p>
              <p className="text-sm text-gray-600">మట్టి పరీక్ష</p>
            </div>
          </div>
        </button>

        <button
          onClick={() => onNavigate('recommendation')}
          className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all active:scale-95"
        >
          <div className="flex flex-col items-center gap-3">
            <div className="w-16 h-16 bg-[#2E7D32] rounded-full flex items-center justify-center">
              <Leaf className="w-8 h-8 text-white" />
            </div>
            <div className="text-center">
              <p className="text-gray-800">Fertilizer Guide</p>
              <p className="text-sm text-gray-600">ఎరువుల మార్గదర్శి</p>
            </div>
          </div>
        </button>

        <button
          onClick={() => onNavigate('planner')}
          className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all active:scale-95"
        >
          <div className="flex flex-col items-center gap-3">
            <div className="w-16 h-16 bg-[#FF9800] rounded-full flex items-center justify-center">
              <Calendar className="w-8 h-8 text-white" />
            </div>
            <div className="text-center">
              <p className="text-gray-800">Daily Planner</p>
              <p className="text-sm text-gray-600">రోజువారీ ప్లానర్</p>
            </div>
          </div>
        </button>

        <button
          onClick={() => onNavigate('reports')}
          className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all active:scale-95"
        >
          <div className="flex flex-col items-center gap-3">
            <div className="w-16 h-16 bg-[#00796B] rounded-full flex items-center justify-center">
              <BarChart3 className="w-8 h-8 text-white" />
            </div>
            <div className="text-center">
              <p className="text-gray-800">Soil Reports</p>
              <p className="text-sm text-gray-600">మట్టి నివేదికలు</p>
            </div>
          </div>
        </button>
      </div>

      {/* Voice Assistant CTA */}
      <div className="bg-white/95 rounded-2xl p-4 text-center shadow-lg">
        <p className="text-gray-700 mb-1">🎙️ Voice Assistant Available</p>
        <p className="text-sm text-gray-600">వాయిస్ అసిస్టెంట్ అందుబాటులో ఉంది</p>
        <p className="text-xs text-gray-500 mt-2">Tap the microphone to speak</p>
      </div>
    </div>
  );
}
