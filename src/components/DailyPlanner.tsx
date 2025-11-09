import { useState } from 'react';
import { ArrowLeft, Plus, TrendingUp, CheckCircle2, Circle } from 'lucide-react';

interface Task {
  id: number;
  title: string;
  titleTelugu: string;
  completed: boolean;
  points: number;
}

interface DailyPlannerProps {
  onNavigate: (screen: string) => void;
}

export function DailyPlanner({ onNavigate }: DailyPlannerProps) {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: 'Water the crops', titleTelugu: 'పంటలకు నీరు పోయండి', completed: false, points: 5 },
    { id: 2, title: 'Apply mulch to field', titleTelugu: 'పొలంలో మల్చ్ వేయండి', completed: true, points: 10 },
    { id: 3, title: 'Turn compost pile', titleTelugu: 'కంపోస్ట్ కుప్పను తిప్పండి', completed: false, points: 5 },
    { id: 4, title: 'Check soil moisture', titleTelugu: 'మట్టి తేమ పరీక్షించండి', completed: true, points: 5 },
    { id: 5, title: 'Weed removal', titleTelugu: 'కలుపు మొక్కల తొలగింపు', completed: false, points: 10 },
  ]);

  const [showAddTask, setShowAddTask] = useState(false);

  const completedTasks = tasks.filter(t => t.completed).length;
  const totalPoints = tasks.filter(t => t.completed).reduce((sum, t) => sum + t.points, 0);
  const fertilityBonus = Math.min(totalPoints, 25);

  const toggleTask = (id: number) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  return (
    <div className="min-h-full bg-[#FAFAFA]">
      {/* Header */}
      <div className="bg-[#2E7D32] p-4 flex items-center gap-3">
        <button onClick={() => onNavigate('home')} className="text-white">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex-1">
          <h2 className="text-white text-xl">Daily Planner</h2>
          <p className="text-white/90 text-sm">రోజువారీ ప్లానర్</p>
        </div>
        <button
          onClick={() => setShowAddTask(true)}
          className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30"
        >
          <Plus className="w-6 h-6 text-white" />
        </button>
      </div>

      <div className="p-6">
        {/* Progress Card */}
        <div className="bg-gradient-to-br from-[#2E7D32] to-[#4CAF50] rounded-2xl p-5 shadow-lg mb-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm opacity-90">Today's Progress</p>
              <p className="text-xs opacity-75">నేటి పురోగతి</p>
            </div>
            <div className="text-right">
              <p className="text-2xl">{completedTasks}/{tasks.length}</p>
              <p className="text-xs opacity-90">Tasks Done</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-white/20 rounded-full h-3 mb-4">
            <div
              className="bg-white h-3 rounded-full transition-all duration-300"
              style={{ width: `${(completedTasks / tasks.length) * 100}%` }}
            ></div>
          </div>

          {/* Fertility Bonus */}
          <div className="flex items-center gap-2 bg-white/10 rounded-lg p-3">
            <TrendingUp className="w-5 h-5" />
            <div className="flex-1">
              <p className="text-sm">Fertility Score Bonus</p>
              <p className="text-xs opacity-75">సారవంతత స్కోరు బోనస్</p>
            </div>
            <p className="text-xl">+{fertilityBonus}</p>
          </div>
        </div>

        {/* Task List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-gray-800">Today's Tasks</h3>
            <p className="text-sm text-gray-600">నేటి పనులు</p>
          </div>

          {tasks.map(task => (
            <div
              key={task.id}
              onClick={() => toggleTask(task.id)}
              className={`bg-white rounded-xl p-4 shadow transition-all cursor-pointer active:scale-98 ${
                task.completed ? 'opacity-75' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0">
                  {task.completed ? (
                    <CheckCircle2 className="w-6 h-6 text-[#4CAF50]" />
                  ) : (
                    <Circle className="w-6 h-6 text-gray-300" />
                  )}
                </div>
                <div className="flex-1">
                  <p className={`text-gray-800 ${task.completed ? 'line-through' : ''}`}>
                    {task.title}
                  </p>
                  <p className={`text-sm text-gray-600 ${task.completed ? 'line-through' : ''}`}>
                    {task.titleTelugu}
                  </p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-[#FF9800]">
                    <span className="text-sm">+{task.points}</span>
                    <span className="text-xs">pts</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add Task Modal */}
        {showAddTask && (
          <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50" style={{ margin: '-2rem' }}>
            <div className="bg-white rounded-t-3xl w-full max-w-[400px] p-6 animate-slide-up">
              <h3 className="text-xl text-gray-800 mb-4">Add Custom Task</h3>
              <p className="text-sm text-gray-600 mb-4">కస్టమ్ టాస్క్ జోడించండి</p>
              
              <input
                type="text"
                placeholder="Task name..."
                className="w-full border border-gray-300 rounded-lg p-3 mb-3"
              />
              <input
                type="text"
                placeholder="తెలుగులో పేరు..."
                className="w-full border border-gray-300 rounded-lg p-3 mb-4"
              />

              <div className="flex gap-3">
                <button
                  onClick={() => setShowAddTask(false)}
                  className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setShowAddTask(false)}
                  className="flex-1 bg-[#2E7D32] text-white py-3 rounded-lg"
                >
                  Add Task
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
