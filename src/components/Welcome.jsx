import { ArrowRight, Heart, BookOpen, Users, Sparkles } from 'lucide-react';

function Welcome({ onStart, userName, setUserName }) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 bg-everwell-100 text-everwell-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
          <Sparkles className="w-4 h-4" />
          Create Your Personal Rule of Life
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6 font-serif">
          Design a Life of
          <span className="block text-everwell-600">Intentional Discipleship</span>
        </h1>

        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          A Rule of Life is a set of practices and rhythms that help you create space
          to be with Jesus, become like Him, and do what He did.
        </p>
      </div>

      {/* Quote */}
      <blockquote className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-12 relative">
        <div className="absolute -top-4 left-8 text-6xl text-everwell-200 font-serif">"</div>
        <p className="text-lg text-gray-700 italic font-serif leading-relaxed pl-8">
          A Rule of Life is a schedule and set of practices and relational rhythms that
          create space for us to be with Jesus, become like him, and do as he did, as
          we live in alignment with our deepest desires.
        </p>
        <footer className="mt-4 pl-8 text-gray-500">
          — Practicing the Way
        </footer>
      </blockquote>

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
          Begin Building Your Rule
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>

        <p className="text-center text-sm text-gray-500 mt-4">
          Takes about 10-15 minutes to complete
        </p>
      </div>

      {/* Tips */}
      <div className="mt-12 bg-sage-50 rounded-xl p-6 border border-sage-200">
        <h3 className="font-semibold text-sage-800 mb-3">Tips for Building Your Rule of Life</h3>
        <ul className="space-y-2 text-sm text-sage-700">
          <li className="flex items-start gap-2">
            <span className="text-sage-500 mt-1">•</span>
            <span><strong>Start where you are</strong> — not where you think you should be</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-sage-500 mt-1">•</span>
            <span><strong>Make it doable</strong> — a few practices done well beats many abandoned</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-sage-500 mt-1">•</span>
            <span><strong>Be specific</strong> — "pray for 10 minutes at 7am" beats "pray more"</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-sage-500 mt-1">•</span>
            <span><strong>Review regularly</strong> — your Rule should grow and change with you</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Welcome;
