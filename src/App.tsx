import { useState } from 'react';
import { HomeScreen } from './components/HomeScreen';
import { SoilHealthCheck } from './components/SoilHealthCheck';
import { RecommendationScreen } from './components/RecommendationScreen';
import { DailyPlanner } from './components/DailyPlanner';
import { SoilReports } from './components/SoilReports';
import { VoiceAssistant } from './components/VoiceAssistant';
import { BottomNavigation } from './components/BottomNavigation';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [soilData, setSoilData] = useState<any>(null);
  const [showVoice, setShowVoice] = useState(false);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen onNavigate={setCurrentScreen} />;
      case 'soil':
        return <SoilHealthCheck onNavigate={setCurrentScreen} setSoilData={setSoilData} />;
      case 'recommendation':
        return <RecommendationScreen onNavigate={setCurrentScreen} soilData={soilData} />;
      case 'planner':
        return <DailyPlanner onNavigate={setCurrentScreen} />;
      case 'reports':
        return <SoilReports onNavigate={setCurrentScreen} />;
      default:
        return <HomeScreen onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center p-4">
      {/* Mobile Frame */}
      <div className="w-full max-w-[400px] h-[800px] bg-white rounded-[40px] shadow-2xl overflow-hidden relative border-8 border-gray-800">
        {/* Status Bar */}
        <div className="bg-[#2E7D32] h-8 flex items-center justify-between px-4">
          <span className="text-white text-xs">9:41</span>
          <div className="flex gap-1">
            <div className="w-4 h-4 bg-white/80 rounded-sm"></div>
            <div className="w-4 h-4 bg-white/80 rounded-sm"></div>
            <div className="w-4 h-4 bg-white/80 rounded-sm"></div>
          </div>
        </div>

        {/* Screen Content */}
        <div className="h-[calc(100%-8rem)] overflow-y-auto">
          {renderScreen()}
        </div>

        {/* Bottom Navigation */}
        <BottomNavigation currentScreen={currentScreen} onNavigate={setCurrentScreen} />

        {/* Voice Assistant Floating Button */}
        <button
          onClick={() => setShowVoice(!showVoice)}
          className="absolute bottom-24 right-6 w-14 h-14 bg-[#2E7D32] rounded-full shadow-lg flex items-center justify-center hover:bg-[#1B5E20] transition-colors"
        >
          <span className="text-2xl">🎙️</span>
        </button>

        {/* Voice Assistant Modal */}
        {showVoice && <VoiceAssistant onClose={() => setShowVoice(false)} />}
      </div>
    </div>
  );
}
