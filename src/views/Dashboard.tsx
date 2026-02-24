import { Mic, FileText, LayoutTemplate, ArrowRight } from 'lucide-react';
import { Card } from '../components/Card';
import { motion } from 'motion/react';
import { View } from '../App';

interface DashboardProps {
  onViewChange: (view: View) => void;
}

export const Dashboard = ({ onViewChange }: DashboardProps) => {
  const modules = [
    {
      id: 'interaction',
      title: 'Interaction',
      description: 'Practice voice & chat role-play with instant AI feedback.',
      icon: Mic,
      color: 'bg-niec-coral/20 text-niec-accent',
    },
    {
      id: 'planning',
      title: 'Planning',
      description: 'Design age-appropriate activities and get expert review.',
      icon: FileText,
      color: 'bg-niec-green/30 text-green-700',
    },
    {
      id: 'environment',
      title: 'Environment',
      description: 'Create safe and engaging learning spaces.',
      icon: LayoutTemplate,
      color: 'bg-blue-100 text-blue-600',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold tracking-tight text-niec-text"
        >
          Practise with your AI mentor before SIP 🌱
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg text-niec-text/70"
        >
          Select a module below to start your practice session.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {modules.map((module, index) => (
          <motion.div
            key={module.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            onClick={() => onViewChange(module.id as View)}
          >
            <Card hover className="h-full flex flex-col justify-between group">
              <div className="space-y-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${module.color}`}>
                  <module.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{module.title}</h3>
                  <p className="text-niec-text/70 leading-relaxed">{module.description}</p>
                </div>
              </div>
              <div className="mt-6 flex items-center text-sm font-medium text-niec-text/50 group-hover:text-niec-accent transition-colors">
                Start Practice <ArrowRight className="w-4 h-4 ml-2" />
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
