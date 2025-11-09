import { ArrowLeft, Leaf, Volume2, Save, TreeDeciduous, Droplets, Flower2 } from 'lucide-react';
import { useState } from 'react';

interface RecommendationScreenProps {
  onNavigate: (screen: string) => void;
  soilData: any;
}

export function RecommendationScreen({ onNavigate }: RecommendationScreenProps) {
  const [playing, setPlaying] = useState(false);
  const [saved, setSaved] = useState(false);

  const handlePlayVoice = () => {
    setPlaying(true);
    setTimeout(() => setPlaying(false), 2000);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="min-h-full bg-[#FAFAFA]">
      {/* Header */}
      <div className="bg-[#2E7D32] p-4 flex items-center gap-3">
        <button onClick={() => onNavigate('home')} className="text-white">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h2 className="text-white text-xl">Soil Recommendations</h2>
          <p className="text-white/90 text-sm">సిఫార్సులు</p>
        </div>
      </div>

      <div className="p-6 space-y-4">
        {/* Fertilizer Recommendation */}
        <div className="bg-white rounded-2xl p-5 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-[#4CAF50] rounded-full flex items-center justify-center">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-gray-800">Fertilizer Type</p>
              <p className="text-sm text-gray-600">ఎరువు రకం</p>
            </div>
          </div>
          <div className="bg-[#E8F5E9] rounded-xl p-4">
            <p className="text-gray-800 mb-2">✓ Organic Compost (సేంద్రీయ ఎరువు)</p>
            <p className="text-gray-700 mb-2">✓ NPK 10:26:26 (రసాయన ఎరువు)</p>
            <p className="text-sm text-gray-600 mt-3">Dosage / మోతాదు:</p>
            <p className="text-gray-800">50 kg per acre / ఎకరాకు 50 కిలోలు</p>
          </div>
        </div>

        {/* Erosion Prevention */}
        <div className="bg-white rounded-2xl p-5 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-[#8D6E63] rounded-full flex items-center justify-center">
              <TreeDeciduous className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-gray-800">Erosion Prevention</p>
              <p className="text-sm text-gray-600">కోత నివారణ చర్యలు</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex gap-3 items-start">
              <span className="text-lg">🌳</span>
              <div>
                <p className="text-gray-800">Plant trees around field borders</p>
                <p className="text-sm text-gray-600">పొలం చుట్టూ చెట్లు నాటండి</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <span className="text-lg">🌾</span>
              <div>
                <p className="text-gray-800">Use contour bunding technique</p>
                <p className="text-sm text-gray-600">కాంటూర్ బండింగ్ ఉపయోగించండి</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <span className="text-lg">🍂</span>
              <div>
                <p className="text-gray-800">Apply mulch to retain moisture</p>
                <p className="text-sm text-gray-600">తేమ నిలుపుకోవడానికి మల్చ్ వేయండి</p>
              </div>
            </div>
          </div>
        </div>

        {/* Composting Instructions */}
        <div className="bg-white rounded-2xl p-5 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-[#FF9800] rounded-full flex items-center justify-center">
              <Flower2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-gray-800">Composting Guide</p>
              <p className="text-sm text-gray-600">కంపోస్ట్ తయారీ విధానం</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex gap-2">
              <span className="text-[#2E7D32] font-bold">1.</span>
              <p className="text-gray-700 text-sm">
                Collect green waste (crop residues, vegetable scraps)
                <br />
                <span className="text-gray-600">పంట వ్యర్థాలు, కూరగాయల తొక్కలు సేకరించండి</span>
              </p>
            </div>
            <div className="flex gap-2">
              <span className="text-[#2E7D32] font-bold">2.</span>
              <p className="text-gray-700 text-sm">
                Mix with cow dung and soil (3:1:1 ratio)
                <br />
                <span className="text-gray-600">ఆవు పేడ, మట్టితో కలపండి (3:1:1 నిష్పత్తి)</span>
              </p>
            </div>
            <div className="flex gap-2">
              <span className="text-[#2E7D32] font-bold">3.</span>
              <p className="text-gray-700 text-sm">
                Water regularly and turn every week
                <br />
                <span className="text-gray-600">వారానికి ఒకసారి తిప్పండి, నీరు పోయండి</span>
              </p>
            </div>
            <div className="flex gap-2">
              <span className="text-[#2E7D32] font-bold">4.</span>
              <p className="text-gray-700 text-sm">
                Ready in 45-60 days
                <br />
                <span className="text-gray-600">45-60 రోజుల్లో సిద్ధం</span>
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-4 pt-4">
          <button
            onClick={handlePlayVoice}
            className={`py-4 rounded-xl flex flex-col items-center justify-center gap-2 transition-all active:scale-95 ${
              playing ? 'bg-[#2E7D32] text-white' : 'bg-white text-gray-800 shadow-lg'
            }`}
          >
            <Volume2 className="w-6 h-6" />
            <div className="text-sm">
              <p>{playing ? 'Playing...' : '🔊 Play Voice'}</p>
              <p className="text-xs opacity-80">తెలుగు వాయిస్</p>
            </div>
          </button>

          <button
            onClick={handleSave}
            className={`py-4 rounded-xl flex flex-col items-center justify-center gap-2 transition-all active:scale-95 ${
              saved ? 'bg-[#4CAF50] text-white' : 'bg-white text-gray-800 shadow-lg'
            }`}
          >
            <Save className="w-6 h-6" />
            <div className="text-sm">
              <p>{saved ? 'Saved!' : '📊 Save Report'}</p>
              <p className="text-xs opacity-80">నివేదిక సేవ్ చేయి</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
