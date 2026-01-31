import { BookOpen, Compass, Hammer, LayoutDashboard } from 'lucide-react';

function Header({ currentStep, totalPractices, onNavigate, steps }) {
  const navItems = [
    { step: steps.WELCOME, label: 'Start', icon: BookOpen },
    { step: steps.EXPLORE, label: 'Explore', icon: Compass },
    { step: steps.BUILD, label: 'Build', icon: Hammer },
    { step: steps.DASHBOARD, label: 'My Rule', icon: LayoutDashboard },
  ];

  const currentIndex = navItems.findIndex(item => item.step === currentStep);

  return (
    <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-everwell-500 to-everwell-700 rounded-xl flex items-center justify-center shadow-lg">
              <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 3v18M6 7l6-4 6 4" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="12" cy="14" r="4"/>
              </svg>
            </div>
            <div>
              <h1 className="font-semibold text-gray-900 text-lg leading-tight">Everwell Church</h1>
              <p className="text-xs text-gray-500">Rule of Life Builder</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = item.step === currentStep;
              const isCompleted = index < currentIndex;
              const isClickable = index <= currentIndex || (index === currentIndex + 1 && totalPractices > 0);

              return (
                <button
                  key={item.step}
                  onClick={() => isClickable && onNavigate(item.step)}
                  disabled={!isClickable}
                  className={`
                    flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                    ${isActive
                      ? 'bg-everwell-100 text-everwell-700'
                      : isCompleted
                        ? 'text-everwell-600 hover:bg-everwell-50'
                        : isClickable
                          ? 'text-gray-600 hover:bg-gray-100'
                          : 'text-gray-300 cursor-not-allowed'
                    }
                  `}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Practice count badge */}
          {totalPractices > 0 && (
            <div className="flex items-center gap-2 bg-sage-100 px-3 py-1.5 rounded-full">
              <span className="text-sm font-medium text-sage-700">
                {totalPractices} practice{totalPractices !== 1 ? 's' : ''}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Mobile progress bar */}
      <div className="md:hidden h-1 bg-gray-100">
        <div
          className="h-full bg-everwell-500 transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / navItems.length) * 100}%` }}
        />
      </div>
    </header>
  );
}

export default Header;
