import React from 'react';
import { Brain, Shield, Mail, Phone, MapPin, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="relative bg-slate-900 border-t border-slate-700/50">
      {/* Main Footer Content */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="relative">
                <Brain className="h-8 w-8 text-blue-400 animate-pulse" />
                <Shield className="h-5 w-5 text-emerald-400 absolute -bottom-1 -right-1" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                SkillForge
              </span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed max-w-md">
              Delhi NCR's premier platform connecting aspiring professionals with top-tier 
              AI and cybersecurity training institutes. Your journey to tech excellence starts here.
            </p>
            <div className="flex space-x-4">
              <button className="bg-blue-600/20 hover:bg-blue-600/30 p-2 rounded-lg transition-colors">
                <Brain className="h-5 w-5 text-blue-400" />
              </button>
              <button className="bg-emerald-600/20 hover:bg-emerald-600/30 p-2 rounded-lg transition-colors">
                <Shield className="h-5 w-5 text-emerald-400" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Training Categories</h4>
            <ul className="space-y-2">
              <li><button className="text-gray-400 hover:text-blue-400 transition-colors">Artificial Intelligence</button></li>
              <li><button className="text-gray-400 hover:text-blue-400 transition-colors">Machine Learning</button></li>
              <li><button className="text-gray-400 hover:text-emerald-400 transition-colors">Ethical Hacking</button></li>
              <li><button className="text-gray-400 hover:text-emerald-400 transition-colors">Cyber Forensics</button></li>
              <li><button className="text-gray-400 hover:text-purple-400 transition-colors">Network Security</button></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-white mb-4">Get In Touch</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-400">
                <MapPin className="h-4 w-4 text-blue-400" />
                <span className="text-sm">Delhi NCR, India</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Phone className="h-4 w-4 text-emerald-400" />
                <span className="text-sm">+91 9999-XXX-XXX</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Mail className="h-4 w-4 text-purple-400" />
                <span className="text-sm">info@skillforge.in</span>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-6">
              <h5 className="font-medium text-white mb-2">Stay Updated</h5>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email"
                  className="flex-1 bg-slate-800 border border-slate-600 rounded-l-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                />
                <button className="bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-500 hover:to-emerald-500 px-4 py-2 rounded-r-lg text-sm font-medium transition-all duration-300">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-700/50 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2025 SkillForge. Empowering careers through premium tech education.
            </p>
            <button 
              onClick={scrollToTop}
              className="group bg-gradient-to-r from-blue-600/20 to-emerald-600/20 hover:from-blue-600/30 hover:to-emerald-600/30 border border-blue-500/30 p-2 rounded-full transition-all duration-300 transform hover:scale-110"
            >
              <ArrowUp className="h-5 w-5 text-blue-400 group-hover:text-white transition-colors" />
            </button>
          </div>
        </div>
      </div>

      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent pointer-events-none"></div>
    </footer>
  );
};

export default Footer;