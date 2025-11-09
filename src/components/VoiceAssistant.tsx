import { X, Mic, Send } from 'lucide-react';
import { useState } from 'react';

interface VoiceAssistantProps {
  onClose: () => void;
}

export function VoiceAssistant({ onClose }: VoiceAssistantProps) {
  const [messages, setMessages] = useState([
    { type: 'bot', text: 'నమస్కారం! మీ మట్టి గురించి నాకు ఏమైనా అడగండి.', textEn: 'Hello! Ask me anything about your soil.' },
  ]);
  const [listening, setListening] = useState(false);
  const [input, setInput] = useState('');

  const handleListen = () => {
    setListening(true);
    setTimeout(() => {
      setListening(false);
      const userMessage = { type: 'user', text: 'మీ మట్టీ పొడిగా ఉంది?', textEn: 'Is my soil dry?' };
      const botResponse = { 
        type: 'bot', 
        text: 'మీ మట్టి పొడిగా ఉంది. నీరు పోయాలి. రోజూ ఉదయం 6 గంటలకు నీరు పోయండి.', 
        textEn: 'Your soil is dry. You need to water it. Water daily at 6 AM.' 
      };
      setMessages([...messages, userMessage, botResponse]);
    }, 2000);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMessage = { type: 'user', text: input, textEn: input };
    const botResponse = { 
      type: 'bot', 
      text: 'మీ ప్రశ్నకు సమాధానం త్వరలో వస్తుంది. మీ మట్టి నివేదికలు తనిఖీ చేయండి.',
      textEn: 'I will answer your question soon. Please check your soil reports.'
    };
    
    setMessages([...messages, userMessage, botResponse]);
    setInput('');
  };

  return (
    <div className="absolute inset-0 bg-white z-50 flex flex-col">
      {/* Header */}
      <div className="bg-[#2E7D32] p-4 flex items-center justify-between">
        <div>
          <h3 className="text-white text-lg">Voice Assistant</h3>
          <p className="text-white/90 text-sm">వాయిస్ అసిస్టెంట్</p>
        </div>
        <button onClick={onClose} className="text-white">
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#FAFAFA]">
        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[75%] rounded-2xl p-4 ${
              msg.type === 'user' 
                ? 'bg-[#2E7D32] text-white' 
                : 'bg-white shadow'
            }`}>
              <p className="mb-1">{msg.text}</p>
              <p className={`text-xs ${msg.type === 'user' ? 'text-white/70' : 'text-gray-500'}`}>
                {msg.textEn}
              </p>
            </div>
          </div>
        ))}

        {listening && (
          <div className="flex justify-start">
            <div className="bg-white shadow rounded-2xl p-4 flex items-center gap-3">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <p className="text-gray-600">Listening in Telugu...</p>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="bg-white border-t border-gray-200 p-4">
        <div className="flex items-center gap-3 mb-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your question..."
            className="flex-1 border border-gray-300 rounded-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
          />
          <button
            onClick={handleSend}
            className="w-12 h-12 bg-[#2E7D32] rounded-full flex items-center justify-center text-white hover:bg-[#1B5E20] transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>

        {/* Microphone Button */}
        <button
          onClick={handleListen}
          disabled={listening}
          className={`w-full py-4 rounded-xl flex items-center justify-center gap-2 transition-all ${
            listening 
              ? 'bg-red-500 text-white' 
              : 'bg-[#2E7D32] text-white hover:bg-[#1B5E20]'
          }`}
        >
          <Mic className={`w-5 h-5 ${listening ? 'animate-pulse' : ''}`} />
          <div>
            <p>{listening ? '🎙️ Listening...' : '🎙️ Tap to Speak Telugu'}</p>
            <p className="text-sm opacity-90">
              {listening ? 'తెలుగులో మాట్లాడండి...' : 'తెలుగులో మాట్లాడటానికి నొక్కండి'}
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}
