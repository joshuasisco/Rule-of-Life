import { Heart } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-everwell-500 to-everwell-700 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 3v18M6 7l6-4 6 4" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="12" cy="14" r="4"/>
              </svg>
            </div>
            <span className="font-medium text-gray-900">Everwell Church</span>
          </div>

          <p className="text-sm text-gray-500 flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-rose-500 fill-rose-500" /> for our church family
          </p>

          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} Everwell Church. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
