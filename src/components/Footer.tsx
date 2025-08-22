import React from 'react';
import { Zap, Mail, Phone, MapPin, Github, Linkedin, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-green-500 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Sports Kitchen</h3>
                <p className="text-sm text-gray-400">Athlete Nutrition</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Elite nutrition engineered for peak performance. Every meal optimized 
              for your training goals and delivered when you need it most.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#categories" className="text-gray-300 hover:text-white transition-colors">Meal Categories</a></li>
              <li><a href="#nutrition" className="text-gray-300 hover:text-white transition-colors">Nutrition Tracker</a></li>
              <li><a href="#plans" className="text-gray-300 hover:text-white transition-colors">Subscription Plans</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-gray-400" />
                <span className="text-gray-300">+91 9593250148</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-gray-400" />
                <span className="text-gray-300">Arghyajyotighosh12@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span className="text-gray-300">IIT KHARAGPUR , India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Sports Kitchen. All rights reserved.
            </div>
            <div className="text-center md:text-right">
              <p className="text-gray-300 text-sm">
                Developed by <span className="font-semibold text-white">Arghyajyoti Ghosh</span>
              </p>
              <p className="text-gray-400 text-xs mt-1">
                IIT Kharagpur
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;