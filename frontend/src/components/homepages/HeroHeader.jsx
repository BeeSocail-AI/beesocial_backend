import { Search, MapPin, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const HeroHeader = () => {
  const [selectedLocation, setSelectedLocation] = useState('Lagos');
  const [isLocationOpen, setIsLocationOpen] = useState(false);

  const locations = ['Lagos', 'Abuja', 'Port Harcourt', 'Ibadan', 'Kano'];

  const eventImages = [
    'images/image1.png',
    'images/image2.png',
    'images/image5.png',
    'images/image4.png',
    'images/image3.png',
    'images/image6.png',
    'images/image7.png'
  ];

  
  return (
    <section className='mb-6'>
        <div className="flex gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 w-2/4">
            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white leading-tight">
                Don't Just Be There - 
                <span className="text-[#8B4513] bg-clip-text"> Live it!</span>
              </h1>
              <p className="text-xl lg:text-2xl text-custom-gray font-medium dark:text-white">
                Discover Epic Events Around You
              </p>
            </div>

            {/* Search Bar */}
            <div className="relative">
              <div className="flex items-center bg-white rounded-full  border border-gray-200 focus-within:border-orange-400 focus-within:ring-1 focus-within:ring-orange-100 transition-all duration-200">
                {/* Search Input */}
                <div className="flex items-center flex-1 pl-6">
                  <Search className=" text-gray-400 mr-3" />
                  <input
                    type="text"
                    placeholder="Search events, Categories"
                    className="flex-1 bg-transparent text-gray-700 placeholder-gray-500 focus:outline-none text-lg"
                  />
                </div>

                {/* Location Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setIsLocationOpen(!isLocationOpen)}
                    className="flex items-center space-x-2 px-6 py-4  bg-amber-600 hover:bg-amber-700 text-white rounded-full transition-colors duration-200"
                  >
                    <MapPin className="w-5 h-5" />
                    <span className="font-medium text-lg">{selectedLocation}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isLocationOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Dropdown Menu */}
                  {isLocationOpen && (
                    <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-10">
                      {locations.map((location) => (
                        <button
                          key={location}
                          onClick={() => {
                            setSelectedLocation(location);
                            setIsLocationOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2 hover:bg-orange-50 transition-colors duration-150 ${
                            selectedLocation === location ? 'bg-orange-100 text-orange-600 font-medium' : 'text-gray-700'
                          }`}
                        >
                          {location}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Images Grid */}
          <div className="w-2/4">
            <div className="grid grid-cols-4 grid-rows-3 gap-4 h-96 lg:h-[500px]">
              {/* Top row - 2 wide images */}
              <div className="col-span-2 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <img 
                  src={eventImages[0]} 
                  alt="Event" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="col-span-2 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <img 
                  src={eventImages[1]} 
                  alt="Event" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Middle row - 3 images (2 small + 1 tall) */}
              <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <img 
                  src={eventImages[2]} 
                  alt="Event" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <img 
                  src={eventImages[3]} 
                  alt="Event" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="col-span-2 row-span-2 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <img 
                  src={eventImages[4]} 
                  alt="Event" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Bottom row - 2 small images (the tall image continues here) */}
              <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <img 
                  src={eventImages[5]} 
                  alt="Event" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <img 
                  src={eventImages[6]} 
                  alt="Event" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
    </section>
  );
};

export default HeroHeader;