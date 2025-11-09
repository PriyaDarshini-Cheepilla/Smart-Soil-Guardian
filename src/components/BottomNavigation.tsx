import { Home, Camera, Calendar, BarChart3, Mic } from 'lucide-react';

interface BottomNavigationProps {
  currentScreen: string;
  onNavigate: (screen: string) => void;
}

export function BottomNavigation({ currentScreen, onNavigate }: BottomNavigationProps) {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home', labelTelugu: 'హోమ్' },
    { id: 'soil', icon: Camera, label: 'Soil', labelTelugu: 'మట్టి' },
    { id: 'planner', icon: Calendar, label: 'Tasks', labelTelugu: 'పనులు' },
    { id: 'reports', icon: BarChart3, label: 'Reports', labelTelugu: 'నివేదికలు' },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-2 flex items-center justify-around">
      {navItems.map(item => {
        const Icon = item.icon;
        const isActive = currentScreen === item.id || 
          (item.id === 'soil' && currentScreen === 'recommendation');
        
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`flex flex-col items-center gap-1 py-2 px-3 rounded-lg transition-all ${
              isActive ? 'bg-[#E8F5E9]' : 'hover:bg-gray-50'
            }`}
          >
            <Icon className={`w-5 h-5 ${isActive ? 'text-[#2E7D32]' : 'text-gray-600'}`} />
            <div className="text-center">
              <p className={`text-xs ${isActive ? 'text-[#2E7D32]' : 'text-gray-600'}`}>
                {item.label}
              </p>
              <p className="text-[10px] text-gray-500">{item.labelTelugu}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
