import { useState } from 'react';
import { Camera, ArrowLeft, CheckCircle2, Droplets, Activity, AlertTriangle } from 'lucide-react';

interface SoilHealthCheckProps {
  onNavigate: (screen: string) => void;
  setSoilData: (data: any) => void;
}

export function SoilHealthCheck({ onNavigate, setSoilData }: SoilHealthCheckProps) {
  const [captured, setCaptured] = useState(false);

  const handleCapture = () => {
    const mockData = {
      soilType: 'Red Loamy Soil',
      soilTypeTelugu: 'ఎరుపు మట్టి',
      moisture: 45,
      fertility: 72,
      pH: 6.5,
      erosionRisk: 25,
    };
    setSoilData(mockData);
    setCaptured(true);
  };

  return (
    <div className="min-h-full bg-[#FAFAFA]">
      {/* Header */}
      <div className="bg-[#2E7D32] p-4 flex items-center gap-3">
        <button onClick={() => onNavigate('home')} className="text-white">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h2 className="text-white text-xl">Soil Health Check</h2>
          <p className="text-white/90 text-sm">మట్టి ఆరోగ్య పరీక్ష</p>
        </div>
      </div>

      <div className="p-6">
        {/* Camera Capture Section */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
          <div className="text-center mb-4">
            <div className="w-full h-48 bg-gradient-to-br from-[#8D6E63] to-[#A1887F] rounded-xl mb-4 flex items-center justify-center overflow-hidden">
              {captured ? (
                <div className="w-full h-full bg-[#8D6E63] flex items-center justify-center">
                  <div className="text-center">
                    <CheckCircle2 className="w-16 h-16 text-white mx-auto mb-2" />
                    <p className="text-white">Soil Sample Captured</p>
                    <p className="text-white/80 text-sm">మట్టి నమూనా సంగ్రహించబడింది</p>
                  </div>
                </div>
              ) : (
                <Camera className="w-20 h-20 text-white/50" />
              )}
            </div>
            <button
              onClick={handleCapture}
              className="w-full bg-[#2E7D32] text-white py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-[#1B5E20] transition-colors active:scale-95"
            >
              <Camera className="w-6 h-6" />
              <div>
                <p>📷 Capture Soil Photo</p>
                <p className="text-sm">మట్టి ఫోటో తీయండి</p>
              </div>
            </button>
          </div>
        </div>

        {/* Analysis Results */}
        {captured && (
          <div className="space-y-4">
            {/* Soil Type */}
            <div className="bg-white rounded-xl p-4 shadow">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#8D6E63] rounded-full flex items-center justify-center">
                  <span className="text-2xl">🌱</span>
                </div>
                <div className="flex-1">
                  <p className="text-gray-600 text-sm">Soil Type / మట్టి రకం</p>
                  <p className="text-gray-800">Red Loamy Soil (ఎరుపు మట్టి)</p>
                </div>
              </div>
            </div>

            {/* Moisture */}
            <div className="bg-white rounded-xl p-4 shadow">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#2196F3] rounded-full flex items-center justify-center">
                  <Droplets className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-gray-600 text-sm">Moisture Level / తేమ స్థాయి</p>
                  <div className="flex items-center gap-2">
                    <p className="text-gray-800">45%</p>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div className="bg-[#2196F3] h-2 rounded-full" style={{ width: '45%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Fertility Score */}
            <div className="bg-white rounded-xl p-4 shadow">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#4CAF50] rounded-full flex items-center justify-center">
                  <Activity className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-gray-600 text-sm">Fertility Score / సారవంతత</p>
                  <div className="flex items-center gap-2">
                    <p className="text-gray-800">72/100</p>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div className="bg-[#4CAF50] h-2 rounded-full" style={{ width: '72%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* pH Level */}
            <div className="bg-white rounded-xl p-4 shadow">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#FF9800] rounded-full flex items-center justify-center">
                  <span className="text-2xl">⚗️</span>
                </div>
                <div className="flex-1">
                  <p className="text-gray-600 text-sm">pH Level / pH స్థాయి</p>
                  <p className="text-gray-800">6.5 (Slightly Acidic / కొంచెం ఆమ్ల)</p>
                </div>
              </div>
            </div>

            {/* Erosion Risk */}
            <div className="bg-white rounded-xl p-4 shadow">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#F44336] rounded-full flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-gray-600 text-sm">Erosion Risk / కోత ప్రమాదం</p>
                  <div className="flex items-center gap-2">
                    <p className="text-gray-800">25% (Low / తక్కువ)</p>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div className="bg-[#F44336] h-2 rounded-full" style={{ width: '25%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Get Recommendations Button */}
            <button
              onClick={() => onNavigate('recommendation')}
              className="w-full bg-[#2E7D32] text-white py-4 rounded-xl hover:bg-[#1B5E20] transition-colors active:scale-95 mt-6"
            >
              <p>Get Recommendations</p>
              <p className="text-sm">సిఫార్సులు పొందండి</p>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
