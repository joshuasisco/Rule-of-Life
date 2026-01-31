import { useState } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { ArrowLeft, ArrowRight, X, GripVertical, Plus, Sun, Calendar, CalendarDays, Repeat } from 'lucide-react';
import { rhythmLabels, rhythmDescriptions } from '../data/practices';

const rhythmIcons = {
  daily: Sun,
  weekly: Calendar,
  monthly: CalendarDays,
  quarterly: Repeat
};

const rhythmColors = {
  daily: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', icon: 'text-amber-500' },
  weekly: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', icon: 'text-blue-500' },
  monthly: { bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-700', icon: 'text-purple-500' },
  quarterly: { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700', icon: 'text-emerald-500' },
};

function SortablePractice({ practice, rhythm, onRemove }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: practice.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`
        flex items-center gap-3 bg-white rounded-lg border-2 border-gray-200 p-3 group
        ${isDragging ? 'opacity-50 shadow-lg' : 'hover:border-gray-300'}
      `}
    >
      <button
        {...attributes}
        {...listeners}
        className="touch-none text-gray-400 hover:text-gray-600 cursor-grab active:cursor-grabbing"
      >
        <GripVertical className="w-5 h-5" />
      </button>

      <span className="flex-grow text-sm text-gray-700">{practice.text}</span>

      {practice.isCustom && (
        <span className="text-xs bg-sage-100 text-sage-600 px-2 py-0.5 rounded-full">
          Custom
        </span>
      )}

      <button
        onClick={() => onRemove(practice.id, rhythm)}
        className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-all"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

function PracticeCard({ practice }) {
  return (
    <div className="flex items-center gap-3 bg-white rounded-lg border-2 border-everwell-400 p-3 shadow-lg">
      <GripVertical className="w-5 h-5 text-gray-400" />
      <span className="flex-grow text-sm text-gray-700">{practice.text}</span>
    </div>
  );
}

function RuleBuilder({
  selectedPractices,
  onRemovePractice,
  onMovePractice,
  onAddCustomPractice,
  onReorderPractices,
  onNext,
  onBack
}) {
  const [activeId, setActiveId] = useState(null);
  const [customInputs, setCustomInputs] = useState({
    daily: '',
    weekly: '',
    monthly: '',
    quarterly: ''
  });

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const findContainer = (id) => {
    if (id in selectedPractices) {
      return id;
    }
    return Object.keys(selectedPractices).find(key =>
      selectedPractices[key].some(p => p.id === id)
    );
  };

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const activeContainer = findContainer(active.id);
    const overContainer = findContainer(over.id) || over.id;

    if (!activeContainer) return;

    if (activeContainer === overContainer) {
      const items = selectedPractices[activeContainer];
      const oldIndex = items.findIndex(p => p.id === active.id);
      const newIndex = items.findIndex(p => p.id === over.id);

      if (oldIndex !== newIndex) {
        onReorderPractices(activeContainer, arrayMove(items, oldIndex, newIndex));
      }
    } else if (overContainer in selectedPractices) {
      onMovePractice(active.id, activeContainer, overContainer);
    }
  };

  const handleAddCustom = (rhythm) => {
    if (customInputs[rhythm].trim()) {
      onAddCustomPractice(customInputs[rhythm].trim(), rhythm);
      setCustomInputs(prev => ({ ...prev, [rhythm]: '' }));
    }
  };

  const activePractice = activeId
    ? Object.values(selectedPractices).flat().find(p => p.id === activeId)
    : null;

  const totalPractices = Object.values(selectedPractices).flat().length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 font-serif mb-2">
          Build Your Rule of Life
        </h2>
        <p className="text-gray-600">
          Organize your practices into daily, weekly, monthly, and quarterly rhythms.
          Drag to reorder or move between categories. Add your own custom practices.
        </p>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {Object.entries(rhythmLabels).map(([rhythm, label]) => {
            const practices = selectedPractices[rhythm];
            const Icon = rhythmIcons[rhythm];
            const colors = rhythmColors[rhythm];

            return (
              <div
                key={rhythm}
                className={`rounded-xl border-2 ${colors.border} ${colors.bg} p-6`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <Icon className={`w-6 h-6 ${colors.icon}`} />
                  <h3 className={`text-xl font-semibold ${colors.text}`}>{label}</h3>
                  <span className={`ml-auto text-sm ${colors.text} opacity-75`}>
                    {practices.length} practice{practices.length !== 1 ? 's' : ''}
                  </span>
                </div>

                <p className="text-sm text-gray-600 mb-4">{rhythmDescriptions[rhythm]}</p>

                <SortableContext
                  items={practices.map(p => p.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <div className="space-y-2 min-h-[100px]">
                    {practices.length === 0 ? (
                      <div className="flex items-center justify-center h-24 border-2 border-dashed border-gray-300 rounded-lg">
                        <p className="text-gray-400 text-sm">Drag practices here or add custom</p>
                      </div>
                    ) : (
                      practices.map(practice => (
                        <SortablePractice
                          key={practice.id}
                          practice={practice}
                          rhythm={rhythm}
                          onRemove={onRemovePractice}
                        />
                      ))
                    )}
                  </div>
                </SortableContext>

                {/* Add Custom Practice */}
                <div className="mt-4 flex gap-2">
                  <input
                    type="text"
                    value={customInputs[rhythm]}
                    onChange={(e) => setCustomInputs(prev => ({ ...prev, [rhythm]: e.target.value }))}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddCustom(rhythm)}
                    placeholder="Add a custom practice..."
                    className="flex-grow px-3 py-2 text-sm rounded-lg border border-gray-300 focus:ring-2 focus:ring-everwell-500 focus:border-everwell-500 outline-none"
                  />
                  <button
                    onClick={() => handleAddCustom(rhythm)}
                    disabled={!customInputs[rhythm].trim()}
                    className="px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Plus className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <DragOverlay>
          {activePractice ? <PracticeCard practice={activePractice} /> : null}
        </DragOverlay>
      </DndContext>

      {/* Summary */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
        <h3 className="font-semibold text-gray-900 mb-4">Your Rule at a Glance</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(rhythmLabels).map(([rhythm, label]) => {
            const Icon = rhythmIcons[rhythm];
            const count = selectedPractices[rhythm].length;

            return (
              <div key={rhythm} className="text-center">
                <Icon className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                <p className="text-2xl font-bold text-gray-900">{count}</p>
                <p className="text-sm text-gray-500">{label}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between pt-6 border-t border-gray-200">
        <button
          onClick={onBack}
          className="btn-secondary flex items-center gap-2"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Explore
        </button>

        <button
          onClick={onNext}
          disabled={totalPractices === 0}
          className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          View My Rule of Life
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

export default RuleBuilder;
