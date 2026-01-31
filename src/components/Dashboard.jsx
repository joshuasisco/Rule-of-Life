import { useRef } from 'react';
import { Download, Printer, Edit3, RefreshCw, Sun, Calendar, CalendarDays, Repeat, Share2, CheckCircle2 } from 'lucide-react';
import { rhythmLabels } from '../data/practices';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const rhythmIcons = {
  daily: Sun,
  weekly: Calendar,
  monthly: CalendarDays,
  quarterly: Repeat
};

const rhythmColors = {
  daily: { bg: 'bg-amber-50', border: 'border-amber-300', text: 'text-amber-800', accent: 'bg-amber-500' },
  weekly: { bg: 'bg-blue-50', border: 'border-blue-300', text: 'text-blue-800', accent: 'bg-blue-500' },
  monthly: { bg: 'bg-purple-50', border: 'border-purple-300', text: 'text-purple-800', accent: 'bg-purple-500' },
  quarterly: { bg: 'bg-emerald-50', border: 'border-emerald-300', text: 'text-emerald-800', accent: 'bg-emerald-500' },
};

function Dashboard({ selectedPractices, userName, onEdit, onStartOver }) {
  const printRef = useRef();

  const totalPractices = Object.values(selectedPractices).flat().length;
  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    const element = printRef.current;
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff'
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const imgWidth = 210;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
    pdf.save(`${userName || 'My'}-Rule-of-Life.pdf`);
  };

  const handleShare = async () => {
    const shareData = {
      title: 'My Rule of Life',
      text: `Check out my Rule of Life from Everwell Church! I've committed to ${totalPractices} spiritual practices.`,
      url: window.location.href
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(
          `My Rule of Life from Everwell Church\n\n${Object.entries(selectedPractices)
            .filter(([, practices]) => practices.length > 0)
            .map(([rhythm, practices]) =>
              `${rhythmLabels[rhythm]}:\n${practices.map(p => `• ${p.text}`).join('\n')}`
            ).join('\n\n')}`
        );
        alert('Copied to clipboard!');
      }
    } catch (err) {
      console.error('Error sharing:', err);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Success Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-everwell-100 rounded-full mb-4">
          <CheckCircle2 className="w-8 h-8 text-everwell-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 font-serif mb-2">
          {userName ? `${userName}'s` : 'Your'} Rule of Life
        </h1>
        <p className="text-gray-600">
          You've created a beautiful rhythm of {totalPractices} spiritual practices.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-8 no-print">
        <button
          onClick={handleDownloadPDF}
          className="btn-primary flex items-center gap-2"
        >
          <Download className="w-5 h-5" />
          Download PDF
        </button>

        <button
          onClick={handlePrint}
          className="btn-secondary flex items-center gap-2"
        >
          <Printer className="w-5 h-5" />
          Print
        </button>

        <button
          onClick={handleShare}
          className="btn-secondary flex items-center gap-2"
        >
          <Share2 className="w-5 h-5" />
          Share
        </button>

        <button
          onClick={onEdit}
          className="btn-outline flex items-center gap-2"
        >
          <Edit3 className="w-5 h-5" />
          Edit
        </button>
      </div>

      {/* Rule of Life Document */}
      <div
        ref={printRef}
        className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden"
      >
        {/* Document Header */}
        <div className="bg-gradient-to-r from-everwell-600 to-everwell-700 text-white p-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 3v18M6 7l6-4 6 4" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="12" cy="14" r="4"/>
              </svg>
            </div>
          </div>
          <h2 className="text-2xl font-serif font-bold mb-1">
            {userName ? `${userName}'s` : 'My'} Rule of Life
          </h2>
          <p className="text-everwell-100 text-sm">Everwell Church</p>
        </div>

        {/* Intro Quote */}
        <div className="p-6 border-b border-gray-200 bg-sage-50">
          <p className="text-center text-gray-700 italic font-serif">
            "Seek first his kingdom and his righteousness, and all these things will be given to you as well."
          </p>
          <p className="text-center text-gray-500 text-sm mt-2">— Matthew 6:33</p>
        </div>

        {/* Practices by Rhythm */}
        <div className="p-6 space-y-6">
          {Object.entries(rhythmLabels).map(([rhythm, label]) => {
            const practices = selectedPractices[rhythm];
            const Icon = rhythmIcons[rhythm];
            const colors = rhythmColors[rhythm];

            if (practices.length === 0) return null;

            return (
              <div key={rhythm} className={`rounded-xl ${colors.bg} border ${colors.border} p-5`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 ${colors.accent} rounded-lg flex items-center justify-center`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className={`font-semibold ${colors.text}`}>{label} Practices</h3>
                    <p className="text-sm text-gray-600">
                      {practices.length} commitment{practices.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>

                <ul className="space-y-2">
                  {practices.map((practice, index) => (
                    <li key={practice.id} className="flex items-start gap-3">
                      <span className={`w-6 h-6 ${colors.accent} text-white rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5`}>
                        {index + 1}
                      </span>
                      <span className="text-gray-700">{practice.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Commitment Section */}
        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <div className="text-center max-w-md mx-auto">
            <h3 className="font-semibold text-gray-900 mb-3">My Commitment</h3>
            <p className="text-gray-600 text-sm mb-6">
              I commit to practicing these rhythms as a way of creating space to be with Jesus,
              become like Him, and do what He did. I will review and adjust this Rule as I grow.
            </p>

            <div className="flex items-center justify-center gap-8 pt-4 border-t border-gray-300">
              <div className="text-center">
                <div className="border-b-2 border-gray-400 w-40 mb-2"></div>
                <p className="text-sm text-gray-500">Signature</p>
              </div>
              <div className="text-center">
                <p className="font-medium text-gray-700 border-b-2 border-gray-400 pb-1 w-32">
                  {today}
                </p>
                <p className="text-sm text-gray-500 mt-2">Date</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-everwell-700 text-white py-4 px-6 text-center">
          <p className="text-sm text-everwell-200">
            Created with the Rule of Life Builder at Everwell Church
          </p>
        </div>
      </div>

      {/* Tips for Success */}
      <div className="mt-8 bg-sage-50 rounded-xl p-6 border border-sage-200 no-print">
        <h3 className="font-semibold text-sage-800 mb-4">Tips for Living Your Rule</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-sage-200 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-sage-700 font-bold">1</span>
            </div>
            <div>
              <p className="font-medium text-sage-800">Post it somewhere visible</p>
              <p className="text-sm text-sage-600">Put your Rule where you'll see it daily</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-sage-200 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-sage-700 font-bold">2</span>
            </div>
            <div>
              <p className="font-medium text-sage-800">Share with someone</p>
              <p className="text-sm text-sage-600">Accountability helps you stay committed</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-sage-200 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-sage-700 font-bold">3</span>
            </div>
            <div>
              <p className="font-medium text-sage-800">Start small</p>
              <p className="text-sm text-sage-600">Begin with one practice per rhythm</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-sage-200 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-sage-700 font-bold">4</span>
            </div>
            <div>
              <p className="font-medium text-sage-800">Review quarterly</p>
              <p className="text-sm text-sage-600">Adjust your Rule as you grow</p>
            </div>
          </div>
        </div>
      </div>

      {/* Start Over */}
      <div className="mt-8 text-center no-print">
        <button
          onClick={onStartOver}
          className="text-gray-500 hover:text-gray-700 flex items-center gap-2 mx-auto"
        >
          <RefreshCw className="w-4 h-4" />
          Start Over with a New Rule
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
