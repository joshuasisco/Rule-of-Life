import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Plus, ChevronDown, ChevronUp } from 'lucide-react';
import {
  Heart, BookOpen, Moon, TreePine, Utensils, Users, Gift, Home, Music,
  VolumeX, CheckCircle, Sparkles, MessageCircle, Scale, HeartHandshake,
  Hand, Ear, Flame, Link, Award, Search, Brain, ListChecks,
  Smile, Feather, Clock, Star, Shield, Target
} from 'lucide-react';
import { categories, suggestedPractices, rhythmLabels, phases } from '../data/practices';

const iconMap = {
  Heart,
  BookOpen,
  Moon,
  TreePine,
  Utensils,
  Users,
  Gift,
  Home,
  Music,
  VolumeX,
  CheckCircle,
  Sparkles,
  MessageCircle,
  Scale,
  HeartHandshake,
  HandHeart: HeartHandshake,
  Handshake: Hand,
  Ear,
  Flame,
  Link,
  Award,
  Search,
  Brain,
  ListChecks,
  Smile,
  Feather,
  Clock,
  Star,
  Shield,
  Target
};

const phaseColors = {
  foundational: {
    bg: 'bg-blue-100',
    text: 'text-blue-600',
    border: 'border-blue-200',
    light: 'bg-blue-50',
    accent: 'bg-blue-500'
  },
  freedom: {
    bg: 'bg-purple-100',
    text: 'text-purple-600',
    border: 'border-purple-200',
    light: 'bg-purple-50',
    accent: 'bg-purple-500'
  },
  family: {
    bg: 'bg-rose-100',
    text: 'text-rose-600',
    border: 'border-rose-200',
    light: 'bg-rose-50',
    accent: 'bg-rose-500'
  },
  formational: {
    bg: 'bg-amber-100',
    text: 'text-amber-600',
    border: 'border-amber-200',
    light: 'bg-amber-50',
    accent: 'bg-amber-500'
  },
  fruitful: {
    bg: 'bg-emerald-100',
    text: 'text-emerald-600',
    border: 'border-emerald-200',
    light: 'bg-emerald-50',
    accent: 'bg-emerald-500'
  },
};

function CategoryExplorer({ onAddPractice, selectedPractices, onNext, onBack }) {
  const [expandedPhase, setExpandedPhase] = useState('foundational');
  const [expandedCategory, setExpandedCategory] = useState(null);

  const getAllSelectedIds = () => {
    return Object.values(selectedPractices).flat().map(p => p.id.split('-').slice(0, 2).join('-'));
  };

  const selectedIds = getAllSelectedIds();

  const isPracticeSelected = (practiceId) => {
    return selectedIds.some(id => practiceId.startsWith(id.split('-').slice(0, 2).join('-')));
  };

  const getCategoriesForPhase = (phaseId) => {
    return categories.filter(cat => cat.phase === phaseId);
  };

  const getSelectedCountForPhase = (phaseId) => {
    const phaseCategories = getCategoriesForPhase(phaseId);
    return phaseCategories.reduce((count, cat) => {
      return count + selectedIds.filter(id => id.startsWith(cat.id)).length;
    }, 0);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 font-serif mb-2">
          Explore Spiritual Practices
        </h2>
        <p className="text-gray-600">
          Browse through the 5 phases of Rhythms. Click on practices to add them to your Rule of Life.
        </p>
      </div>

      {/* Phase Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {phases.map((phase) => {
          const colors = phaseColors[phase.id];
          const isActive = expandedPhase === phase.id;
          const selectedCount = getSelectedCountForPhase(phase.id);

          return (
            <button
              key={phase.id}
              onClick={() => {
                setExpandedPhase(phase.id);
                setExpandedCategory(null);
              }}
              className={`
                px-4 py-2 rounded-lg font-medium text-sm transition-all
                ${isActive
                  ? `${colors.accent} text-white shadow-md`
                  : `${colors.light} ${colors.text} hover:${colors.bg}`
                }
              `}
            >
              {phase.name}
              {selectedCount > 0 && (
                <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${isActive ? 'bg-white/20' : colors.bg}`}>
                  {selectedCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Phase Description */}
      {expandedPhase && (
        <div className={`${phaseColors[expandedPhase].light} rounded-xl p-6 mb-6 border ${phaseColors[expandedPhase].border}`}>
          <h3 className={`font-semibold ${phaseColors[expandedPhase].text} text-lg mb-2`}>
            {phases.find(p => p.id === expandedPhase)?.name}
          </h3>
          <p className="text-gray-600">
            {phases.find(p => p.id === expandedPhase)?.description}
          </p>
          <p className="text-sm text-gray-500 mt-2">
            {phases.find(p => p.id === expandedPhase)?.weeks} weeks in the Rhythms program
          </p>
        </div>
      )}

      {/* Categories for Selected Phase */}
      <div className="space-y-4 mb-8">
        {getCategoriesForPhase(expandedPhase).map((category) => {
          const Icon = iconMap[category.icon] || Heart;
          const colors = phaseColors[expandedPhase];
          const isExpanded = expandedCategory === category.id;
          const practices = suggestedPractices[category.id] || [];
          const categorySelectedCount = selectedIds.filter(id => id.startsWith(category.id)).length;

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
                className="w-full p-5 flex items-center gap-4 text-left"
              >
                <div className={`w-12 h-12 ${colors.bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`w-6 h-6 ${colors.text}`} />
                </div>

                <div className="flex-grow">
                  <h3 className="text-lg font-semibold text-gray-900">{category.name}</h3>
                  <p className="text-gray-600 text-sm mt-0.5">{category.description}</p>
                </div>

                <div className="flex items-center gap-3">
                  {categorySelectedCount > 0 && (
                    <span className={`${colors.bg} ${colors.text} px-3 py-1 rounded-full text-sm font-medium`}>
                      {categorySelectedCount} selected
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
