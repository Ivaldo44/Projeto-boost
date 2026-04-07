import { Link } from 'react-router-dom';
import { Gamepad2, Twitter, Github, Youtube, Mail } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-black border-t border-zinc-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                <Gamepad2 className="text-white" size={20} />
              </div>
              <span className="text-lg font-bold tracking-tighter text-white">NEXUS</span>
            </Link>
            <p className="text-zinc-500 text-sm leading-relaxed mb-6">
              The premier marketplace for professional gaming services. Level up your gaming experience with top-tier players.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Github size={20} /></a>
              <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Youtube size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Marketplace</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/marketplace" className="text-zinc-500 hover:text-purple-500 transition-colors">All Services</Link></li>
              <li><Link to="/marketplace?category=Boosting" className="text-zinc-500 hover:text-purple-500 transition-colors">Rank Boosting</Link></li>
              <li><Link to="/marketplace?category=Coaching" className="text-zinc-500 hover:text-purple-500 transition-colors">Coaching</Link></li>
              <li><Link to="/marketplace?category=Farming" className="text-zinc-500 hover:text-purple-500 transition-colors">Farming</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="text-zinc-500 hover:text-purple-500 transition-colors">Help Center</a></li>
              <li><a href="#" className="text-zinc-500 hover:text-purple-500 transition-colors">Safety & Security</a></li>
              <li><a href="#" className="text-zinc-500 hover:text-purple-500 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-zinc-500 hover:text-purple-500 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Newsletter</h4>
            <p className="text-zinc-500 text-sm mb-4">Get the latest updates and offers.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-purple-500 w-full"
              />
              <button className="bg-purple-600 p-2 rounded-lg text-white hover:bg-purple-700 transition-colors">
                <Mail size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-600 text-xs">
            © 2026 Nexus Gaming Marketplace. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-zinc-600">
            <a href="#" className="hover:text-zinc-400">Cookie Settings</a>
            <a href="#" className="hover:text-zinc-400">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
