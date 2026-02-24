import { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './views/Dashboard';
import { Interaction } from './views/Interaction';
import { Planning } from './views/Planning';
import { Environment } from './views/Environment';

export type View = 'dashboard' | 'interaction' | 'planning' | 'environment';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onViewChange={setCurrentView} />;
      case 'interaction':
        return <Interaction onBack={() => setCurrentView('dashboard')} />;
      case 'planning':
        return <Planning onBack={() => setCurrentView('dashboard')} />;
      case 'environment':
        return <Environment onBack={() => setCurrentView('dashboard')} />;
      default:
        return <Dashboard onViewChange={setCurrentView} />;
    }
  };

  return (
    <Layout>
      {renderView()}
    </Layout>
  );
}
