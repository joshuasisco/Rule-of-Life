import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Plus, ChevronDown, ChevronUp } from 'lucide-react';
import { Heart, BookOpen, Moon, TreePine, Utensils, Users, Gift, Minimize2, Home } from 'lucide-react';
import { categories, suggestedPractices, rhythmLabels } from '../data/practices';

const iconMap = {
  Heart,
  BookOpen,
  Moon,
  TreePine,
  Utensils,
  Users,
  Gift,
  Minimize2,
  Home
};

const colorClasses = {
  rose: { bg: 'bg-rose-100', text: 'text-rose-600', border: 'border-rose-200', light: 'bg-rose-50' },
  amber: { bg: 'bg-amber-100', text: 'text-amber-600', border: 'border-amber-200', light: 'bg-amber-50' },
  indigo: { bg: 'bg-indigo-100', text: 'text-indigo-600', border: 'border-indigo-200', light: 'bg-indigo-50' },
  emerald: { bg: 'bg-emerald-100', text: 'text-emerald-600', border: 'border-emerald-200', light: 'bg-emerald-50' },
  orange: { bg: 'bg-orange-100', text: 'text-orange-600', border: 'border-orange-200', light: 'bg-orange-50' },
  blue: { bg: 'bg-blue-100', text: 'text-blue-600', border: 'border-blue-200', light: 'bg-blue-50' },
  teal: { bg: 'bg-teal-100', text: 'text-teal-600', border: 'border-teal-200', light: 'bg-teal-50' },
  slate: { bg: 'bg-slate-100', text: 'text-slate-600', border: 'border-slate-200', light: 'bg-slate-50' },
  warmth: { bg: 'bg-warmth-100', text: 'text-warmth-600', border: 'border-warmth-200', light: 'bg-warmth-50' },
};

function CategoryExplorer({ onAddPractice, selectedPractices, onNext, onBack }) {
  const [expandedCategory, setExpandedCategory] = useState(categories[0].id);

  const getAllSelectedIds = () => {
    return Object.values(selectedPractices).flat().map(p => p.id.split('-').slice(0, 2).join('-'));
  };

  const selectedIds = getAllSelectedIds();

  const isPracticeSelected = (practiceId) => {
    return selectedIds.some(id => practiceId.startsWith(id.split('-').slice(0, 2).join('-')));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 font-serif mb-2">
          Explore Spiritual Practices
        </h2>
        <p className="text-gray-600">
          Browse through nine categories of spiritual disciplines. Click on practices to add them to your Rule of Life.
        </p>
      </div>

      {/* Categories Grid */}
      <div className="space-y-4 mb-8">
        {categories.map((category) => {
          const Icon = iconMap[category.icon];
          const colors = colorClasses[category.color] || colorClasses.slate;
          const isExpanded = expandedCategory === category.id;
          const practices = suggestedPractices[category.id] || [];

          return (
            <div
              key={category.id}
              className={`bg-white rounded-xl border-2 transition-all duration-200 ${
                isExpanded ? `${colors.border} shadow-md` : 'border-gray-200'
              }`}
            >
              {/* Category Header */}
              <button
                onClick={() => setExpandedCategory(isExpanded ? null : category.id)}
                className="w-full p-6 flex items-center gap-4 text-left"
              >
                <div className={`w-14 h-14 ${colors.bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`w-7 h-7 ${colors.text}`} />
                </div>

                <div className="flex-grow">
                  <h3 className="text-xl font-semibold text-gray-900">{category.name}</h3>
                  <p className="text-gray-600 text-sm mt-1">{category.description}</p>
                </div>

                <div className="flex items-center gap-3">
                  {selectedIds.filter(id => id.startsWith(category.id)).length > 0 && (
                    <span className={`${colors.bg} ${colors.text} px-3 py-1 rounded-full text-sm font-medium`}>
                      {selectedIds.filter(id => id.startsWith(category.id)).length} selected
                    </span>
                  )}
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </div>
              </button>

              {/* Practices List */}
              {isExpanded && (
                <div className={`${colors.light} border-t ${colors.border} p-6`}>
                  <p className="text-sm italic text-gray-500 mb-4">{category.verse}</p>

                  {/* Group by rhythm */}
                  {['daily', 'weekly', 'monthly', 'quarterly'].map(rhythm => {
                    const rhythmPractices = practices.filter(p => p.rhythm === rhythm);
                    if (rhythmPractices.length === 0) return null;

                    return (
                      <div key={rhythm} className="mb-6 last:mb-0">
                        <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
                          {rhythmLabels[rhythm]} Practices
                        </h4>
                        <div className="grid sm:grid-cols-2 gap-3">
                          {rhythmPractices.map(practice => {
                            const isSelected = isPracticeSelected(practice.id);

                            return (
                              <button
                                key={practice.id}
                                onClick={() => !isSelected && onAddPractice(practice, rhythm)}
                                disabled={isSelected}
                                className={`
                                  flex items-center gap-3 p-4 rounded-lg text-left transition-all duration-200
                                  ${isSelected
                                    ? 'bg-white border-2 border-everwell-500 opacity-75'
                                    : 'bg-white border-2 border-gray-200 hover:border-everwell-400 hover:shadow-sm'
                                  }
                                `}
                              >
                                <div className={`
                                  w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0
                                  ${isSelected
                                    ? 'bg-everwell-500 text-white'
                                    : 'bg-gray-100 text-gray-400'
                                  }
                                `}>
                                  {isSelected ? (
                                    <Check className="w-4 h-4" />
                                  ) : (
                                    <Plus className="w-4 h-4" />
                                  )}
                                </div>
                                <span className={`text-sm ${isSelected ? 'text-gray-500' : 'text-gray-700'}`}>
                                  {practice.text}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between pt-6 border-t border-gray-200">
        <button
          onClick={onBack}
          className="btn-secondary flex items-center gap-2"
        >
          <ArrowLeft className="w-5 h-5" />
          Back
        </button>

        <div className="text-center">
          <p className="text-sm text-gray-500">
            {Object.values(selectedPractices).flat().length} practices selected
          </p>
        </div>

        <button
          onClick={onNext}
          className="btn-primary flex items-center gap-2"
        >
          Review & Customize
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

export default CategoryExplorer;
