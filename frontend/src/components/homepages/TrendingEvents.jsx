import React, { useState } from 'react';
import { EventCard } from '../EventCard';

const TrendingEvents = () => {
  const [activeTab, setActiveTab] = useState('All');

  const tabs = [
    'All', 'Today', 'Tomorrow', 'This Week', 'This Weekend', 'Next Week', 'Next Weekend', 'This Month'
  ];

  const events = [
    {
      id: 1,
      title: 'TIME Conference 2025',
      location: 'Lagos Oriental Hotel',
      date: 'Sun, 21 Apr',
      time: '8:30 AM',
      interested: 165,
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop',
      isFree: false,
      category: 'Business'
    },
    {
      id: 2,
      title: 'Smart Living Expo Africa',
      location: 'Balmoral Conventional Centre, Victoria Island',
      date: '17-18 May',
      time: '',
      interested: 113,
      image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&h=300&fit=crop',
      isFree: false,
      category: 'Technology'
    },
    {
      id: 3,
      title: 'Traders Fair 2025 - Nigeria, 5 April, LAGOS (Financial Event)',
      location: 'Lagos Continental Hotel',
      date: 'Sat, 05 Apr',
      time: '11:30 AM',
      interested: 165,
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop',
      isFree: false,
      category: 'Finance'
    },
    {
      id: 4,
      title: 'Nigeria Female Entrepreneurs Conference',
      location: 'The Zone',
      date: '30-31 May',
      time: '',
      interested: 165,
      image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400&h=300&fit=crop',
      isFree: true,
      category: 'Business'
    },
    {
      id: 5,
      title: 'Chocolate City Unsigned',
      location: 'Lagos State, Nigeria',
      date: 'Sat, 22 Mar',
      time: '8:30 AM',
      interested: 11,
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop',
      isFree: false,
      category: 'Music'
    },
    {
      id: 6,
      title: 'REWIRE FEST 2025',
      location: 'Four Points by Sheraton Lagos',
      date: 'Sat, 22 Apr',
      time: '',
      interested: 0,
      image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400&h=300&fit=crop',
      isFree: false,
      category: 'Festival'
    }
  ];

  return (
    <section className='py-8'>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-xl md:text-2xl font-bold text-custom-brown dark:text-white mb-8">
          Trending Events in Lagos
        </h2>

        {/* Filter Tabs */}
        <div className="flex justify-between gap-2 overflow-x-auto scrollbar-hide pb-4">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                activeTab === tab
                  ? 'bg-custom-orange text-white shadow-md'
                  : ' text-custom-gray hover:bg-gray-200 dark:text-white dark:hover:text-black'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {events.map((event) => (
         <EventCard event={event} />
        ))}
      </div>

      {/* View All Button */}
      <div className="flex justify-center">
        <button className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-full font-medium dark:text-white">
          View all events in Lagos
        </button>
      </div>
    </section>
  );
};

export default TrendingEvents;