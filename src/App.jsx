import { useState } from 'react';
import Header from './components/Header';
import Welcome from './components/Welcome';
import CategoryExplorer from './components/CategoryExplorer';
import RuleBuilder from './components/RuleBuilder';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';

const STEPS = {
  WELCOME: 'welcome',
  EXPLORE: 'explore',
  BUILD: 'build',
  DASHBOARD: 'dashboard'
};

function App() {
  const [currentStep, setCurrentStep] = useState(STEPS.WELCOME);
  const [selectedPractices, setSelectedPractices] = useState({
    daily: [],
    weekly: [],
    monthly: [],
    quarterly: []
  });
  const [userName, setUserName] = useState('');

  const handleAddPractice = (practice, rhythm) => {
    setSelectedPractices(prev => ({
      ...prev,
      [rhythm]: [...prev[rhythm], { ...practice, id: `${practice.id}-${Date.now()}` }]
    }));
  };

  const handleRemovePractice = (practiceId, rhythm) => {
    setSelectedPractices(prev => ({
      ...prev,
      [rhythm]: prev[rhythm].filter(p => p.id !== practiceId)
    }));
  };

  const handleMovePractice = (practiceId, fromRhythm, toRhythm) => {
    const practice = selectedPractices[fromRhythm].find(p => p.id === practiceId);
    if (practice) {
      setSelectedPractices(prev => ({
        ...prev,
        [fromRhythm]: prev[fromRhythm].filter(p => p.id !== practiceId),
        [toRhythm]: [...prev[toRhythm], practice]
      }));
    }
  };

  const handleAddCustomPractice = (text, rhythm) => {
    const customPractice = {
      id: `custom-${Date.now()}`,
      text,
      rhythm,
      isCustom: true
    };
    setSelectedPractices(prev => ({
      ...prev,
      [rhythm]: [...prev[rhythm], customPractice]
    }));
  };

  const handleReorderPractices = (rhythm, newOrder) => {
    setSelectedPractices(prev => ({
      ...prev,
      [rhythm]: newOrder
    }));
  };

  const totalPractices = Object.values(selectedPractices).flat().length;

  const renderStep = () => {
    switch (currentStep) {
      case STEPS.WELCOME:
        return (
          <Welcome
            onStart={() => setCurrentStep(STEPS.EXPLORE)}
            userName={userName}
            setUserName={setUserName}
          />
        );
      case STEPS.EXPLORE:
        return (
          <CategoryExplorer
            onAddPractice={handleAddPractice}
            selectedPractices={selectedPractices}
            onNext={() => setCurrentStep(STEPS.BUILD)}
            onBack={() => setCurrentStep(STEPS.WELCOME)}
          />
        );
      case STEPS.BUILD:
        return (
          <RuleBuilder
            selectedPractices={selectedPractices}
            onRemovePractice={handleRemovePractice}
            onMovePractice={handleMovePractice}
            onAddCustomPractice={handleAddCustomPractice}
            onReorderPractices={handleReorderPractices}
            onNext={() => setCurrentStep(STEPS.DASHBOARD)}
            onBack={() => setCurrentStep(STEPS.EXPLORE)}
          />
        );
      case STEPS.DASHBOARD:
        return (
          <Dashboard
            selectedPractices={selectedPractices}
            userName={userName}
            onEdit={() => setCurrentStep(STEPS.BUILD)}
            onStartOver={() => {
              setSelectedPractices({ daily: [], weekly: [], monthly: [], quarterly: [] });
              setCurrentStep(STEPS.WELCOME);
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sage-50 via-white to-everwell-50">
      <Header
        currentStep={currentStep}
        totalPractices={totalPractices}
        onNavigate={setCurrentStep}
        steps={STEPS}
      />

      <main className="pb-16">
        {renderStep()}
      </main>

      <Footer />
    </div>
  );
}

export default App;
