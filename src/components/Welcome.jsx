import { ArrowRight, Heart, BookOpen, Users, Sparkles, Play } from 'lucide-react';
import { phases } from '../data/practices';

const phaseColors = {
  foundational: { bg: 'bg-blue-100', text: 'text-blue-600' },
  freedom: { bg: 'bg-purple-100', text: 'text-purple-600' },
  family: { bg: 'bg-rose-100', text: 'text-rose-600' },
  formational: { bg: 'bg-amber-100', text: 'text-amber-600' },
  fruitful: { bg: 'bg-emerald-100', text: 'text-emerald-600' },
};

function Welcome({ onStart, userName, setUserName }) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 bg-everwell-100 text-everwell-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
          <Sparkles className="w-4 h-4" />
          Everwell Church Rhythms
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6 font-serif">
          Build Your
          <span className="block text-everwell-600">Rule of Life</span>
        </h1>

        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Create a personalized rhythm of spiritual practices that will help you
          walk with Jesus and grow in your faith.
        </p>
      </div>

      {/* Scripture Quote */}
      <blockquote className="bg-gradient-to-br from-everwell-50 to-white rounded-2xl p-8 shadow-sm border border-everwell-100 mb-12 relative">
        <div className="absolute -top-4 left-8 text-6xl text-everwell-200 font-serif">"</div>
        <p className="text-lg text-gray-700 italic font-serif leading-relaxed pl-8">
          Are you tired? Worn out? Burned out on religion? Come to me. Get away with me
          and you'll recover your life. I'll show you how to take a real rest. Walk with
          me and work with me—watch how I do it. <strong>Learn the unforced rhythms of grace.</strong> I
          won't lay anything heavy or ill-fitting on you. Keep company with me and you'll
          learn to live freely and lightly.
        </p>
        <footer className="mt-4 pl-8 text-everwell-600 font-medium">
          — Matthew 11:28-30 MSG
        </footer>
      </blockquote>

      {/* 5 Phases Overview */}
      <div className="mb-12">
        <h2 className="text-center text-lg font-semibold text-gray-900 mb-6">
          The 5 Phases of Rhythms
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {phases.map((phase) => {
            const colors = phaseColors[phase.id];
            return (
              <div
                key={phase.id}
                className={`${colors.bg} rounded-xl p-4 text-center`}
              >
                <p className={`font-semibold ${colors.text} text-sm`}>{phase.name.replace(' Rhythms', '')}</p>
                <p className="text-xs text-gray-600 mt-1">{phase.weeks} weeks</p>
              </div>
            );
          })}
        </div>
        <p className="text-center text-sm text-gray-500 mt-3">
          34 weeks of collaborative discipleship
        </p>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center mb-4">
            <Heart className="w-6 h-6 text-rose-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Be With Jesus</h3>
          <p className="text-gray-600 text-sm">
            Choose practices that help you spend intentional time in God's presence each day.
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-4">
            <BookOpen className="w-6 h-6 text-amber-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Become Like Him</h3>
          <p className="text-gray-600 text-sm">
            Select spiritual disciplines that will transform your character over time.
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
            <Users className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Do What He Did</h3>
          <p className="text-gray-600 text-sm">
            Build habits of service, generosity, and hospitality that reflect Jesus to the world.
          </p>
        </div>
      </div>

      {/* Video Link */}
      <div className="bg-gray-900 rounded-xl p-6 mb-12 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
            <Play className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-white font-medium">New to Rhythms?</p>
            <p className="text-gray-400 text-sm">Watch the introduction video</p>
          </div>
        </div>
        <a
          href="https://www.youtube.com/watch?v=nZPYn-yw1Is"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white text-gray-900 px-4 py-2 rounded-lg font-medium text-sm hover:bg-gray-100 transition-colors"
        >
          Watch Video
        </a>
      </div>

      {/* Name Input & Start Button */}
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 max-w-md mx-auto">
        <label htmlFor="userName" className="block text-sm font-medium text-gray-700 mb-2">
          What's your name?
        </label>
        <input
          type="text"
          id="userName"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          placeholder="Enter your name"
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-everwell-500 focus:border-everwell-500 outline-none transition-all mb-4"
        />

        <button
          onClick={onStart}
          className="w-full btn-primary flex items-center justify-center gap-2 group"
        >
          Build My Rule of Life
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>

        <p className="text-center text-sm text-gray-500 mt-4">
          Takes about 10-15 minutes to complete
        </p>
      </div>

      {/* Rhythms Group Info */}
      <div className="mt-12 bg-sage-50 rounded-xl p-6 border border-sage-200">
        <h3 className="font-semibold text-sage-800 mb-3">About Rhythms Groups</h3>
        <p className="text-sm text-sage-700 mb-4">
          Rhythms groups are made up of three or four people of your choosing. The key
          ingredients are honesty, vulnerability, willingness to pray for one another,
          and a shared desire to contend and grow in Jesus.
        </p>
        <a
          href="https://everwellchurch.churchcenter.com/people/forms/210249"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-everwell-600 font-medium text-sm hover:text-everwell-700"
        >
          Join a Rhythms Group
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>

      {/* Tips */}
      <div className="mt-6 bg-white rounded-xl p-6 border border-gray-200">
        <h3 className="font-semibold text-gray-800 mb-3">Tips for Building Your Rule of Life</h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li className="flex items-start gap-2">
            <span className="text-everwell-500 mt-1">•</span>
            <span><strong>Start where you are</strong> — not where you think you should be</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-everwell-500 mt-1">•</span>
            <span><strong>Make it doable</strong> — a few practices done well beats many abandoned</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-everwell-500 mt-1">•</span>
            <span><strong>Be specific</strong> — "pray for 10 minutes at 7am" beats "pray more"</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-everwell-500 mt-1">•</span>
            <span><strong>Review regularly</strong> — your Rule should grow and change with you</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Welcome;
