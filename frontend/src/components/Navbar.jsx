import { Search, MapPin, Plus, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="shadow-sm border-b border-gray-200 dark:border-transparent py-4 px-2">
      <div className="max-w-7xl mx-auto">
        {/* Desktop Layout */}
        <div className="hidden lg:flex items-center justify-between">
          {/* Logo and Create Event */}
          <div className="flex items-center space-x-6">
            {/* Logo */}
            <div className="w-32 h-14">
              <img
                src="images/beeSocial.png"
                alt=""
                className="w-full h-full"
              />
            </div>

            {/* Create Event Button */}
            <button className="flex items-center space-x-2 text-custom-gray dark:text-white">
              <Plus className="w-4 h-4" />
              <span className="font-medium text-lg">Create Event</span>
            </button>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md mx-8">
            <div className="relative flex items-center bg-gray-50 rounded-full border border-gray-400 focus-within:border-gray-300 focus-within:ring-2 focus-within:ring-custom-yellow focus-within:ring-opacity-20">
              <div className="flex items-center pl-4">
                <Search className="w-4 h-4 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search events"
                className="flex-1 bg-transparent px-3 py-2 text-[#716C6C] placeholder-[#716C6C] focus:outline-none"
              />
              <div className="flex items-center px-3">
                <div className="w-px h-4 bg-gray-300 mr-3"></div>
                <MapPin className="w-4 h-4 text-gray-400 mr-2" />
                <span className="text-gray-600 text-sm">Lagos</span>
              </div>
            </div>
          </div>

          {/* Auth Buttons */}
          <div className="flex justify-center gap-4">
            <Link
              to="/login"
              className="inline-block px-6 py-2 text-gray-600 font-medium border border-gray-400 dark:border-custom-light-orange dark:text-custom-light-orange rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Log in to BeeSocial"
            >
              Log In
            </Link>
            <Link
              to="/signup"
              className="inline-block px-6 py-2 bg-yellow-400 text-gray-600 font-medium rounded-full hover:bg-yellow-500 transition-colors"
              aria-label="Sign up for BeeSocial"
            >
              Sign Up
            </Link>
          </div>
        </div>

        {/* Tablet Layout */}
        <div className="hidden md:flex lg:hidden items-center justify-between">
          {/* Logo */}
          <div className="w-28 h-12">
            <img src="images/beeSocial.png" alt="" className="w-full h-full" />
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-sm mx-4">
            <div className="relative flex items-center bg-gray-50 rounded-full border border-gray-400 focus-within:border-gray-300 focus-within:ring-2 focus-within:ring-custom-yellow focus-within:ring-opacity-20">
              <div className="flex items-center pl-3">
                <Search className="w-4 h-4 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search events"
                className="flex-1 bg-transparent px-2 py-2 text-[#716C6C] placeholder-[#716C6C] focus:outline-none text-sm"
              />
              <div className="flex items-center px-2">
                <MapPin className="w-3 h-3 text-gray-400 mr-1" />
                <span className="text-gray-600 text-xs">Lagos</span>
              </div>
            </div>
          </div>

          {/* Tablet Action Buttons */}
          <div className="flex justify-center gap-4">
            <Link
              to="/login"
              className="inline-block px-6 py-2 text-gray-600 font-medium border border-gray-400 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Log in to BeeSocial"
            >
              Log In
            </Link>
            <Link
              to="/signup"
              className="inline-block px-6 py-2 bg-yellow-400 text-gray-600 font-medium rounded-full hover:bg-yellow-500 transition-colors"
              aria-label="Sign up for BeeSocial"
            >
              Sign Up
            </Link>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden">
          {/* Mobile Header */}
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="w-24 h-10">
              <img
                src="images/beeSocial.png"
                alt=""
                className="w-full h-full"
              />
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Search (Always Visible) */}
          <div className="mt-3">
            <div className="relative flex items-center bg-gray-50 rounded-full border border-gray-400 focus-within:border-gray-300 focus-within:ring-2 focus-within:ring-custom-yellow focus-within:ring-opacity-20">
              <div className="flex items-center pl-3">
                <Search className="w-4 h-4 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search events"
                className="flex-1 bg-transparent px-2 py-2 text-[#716C6C] placeholder-[#716C6C] focus:outline-none text-sm"
              />
              <div className="flex items-center px-2">
                <MapPin className="w-3 h-3 text-gray-400 mr-1" />
                <span className="text-gray-600 text-xs">Lagos</span>
              </div>
            </div>
          </div>

          {/* Mobile Menu (Collapsible) */}
          {isMobileMenuOpen && (
            <div className="mt-4 pb-4 border-t border-gray-200 pt-4 space-y-3">
              {/* Create Event Button */}
              <button className="w-full flex items-center justify-center space-x-2 text-custom-gray hover:text transition-colors py-2 border border-gray-300 rounded-full">
                <Plus className="w-4 h-4" />
                <span className="font-medium">Create Event</span>
              </button>

              {/* Auth Buttons */}
              <div className="space-y-2">
                <Link
                  to="/login"
                  className="block w-full px-4 py-2 text-custom-gray cursor-pointer hover:text-gray-800 font-medium transition-colors border-gray-400 border rounded-full text-center"
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  className="block w-full px-6 py-2 bg-custom-light-orange hover:bg-yellow-500 text-custom-gray font-medium rounded-full transition-colors text-center"
                >
                  Sign Up
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
