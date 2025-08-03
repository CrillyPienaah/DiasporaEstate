import { Building, Facebook, Twitter, Linkedin, Instagram, Shield, Lock, Award } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Building className="text-white text-lg" />
              </div>
              <span className="text-xl font-bold">E. Wells Realty</span>
            </div>
            <p className="text-gray-400 mb-4">
              Empowering African diaspora investors to build generational wealth through strategic real estate investments.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Invest</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-primary transition-colors">Browse Properties</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Investment Calculator</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Market Analysis</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Portfolio Tracker</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Learn</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-primary transition-colors">Investment Guide</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Market Reports</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Webinars</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Legal</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">© 2024 E. Wells Realty. All rights reserved.</p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0 text-sm text-gray-400">
            <span className="flex items-center">
              <Shield className="h-4 w-4 mr-2" />
              SEC Registered
            </span>
            <span className="flex items-center">
              <Lock className="h-4 w-4 mr-2" />
              Bank-Grade Security
            </span>
            <span className="flex items-center">
              <Award className="h-4 w-4 mr-2" />
              SIPC Protected
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
