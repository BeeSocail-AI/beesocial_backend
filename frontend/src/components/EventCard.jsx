import React from "react";
import { Heart, Star } from 'lucide-react';


export const EventCard = ({ event }) => {
  return (
    <div
      key={event.id}
      className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group cursor-pointer"
    >
      {/* Event Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Favorite Button */}
        <button className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors duration-200">
          <Heart className="w-5 h-5 text-gray-600 hover:text-red-500" />
        </button>

        {/* Free Badge */}
        {event.isFree && (
          <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
            Free
          </div>
        )}
      </div>

      {/* Event Details */}
      <div className="p-6">
        <h3 className="font-bold text-xl text-custom-brown mb-2 line-clamp-2 group-hover:text-amber-600 transition-colors duration-200">
          {event.title}
        </h3>

        <p className="text-custom-brown text-sm mb-3 line-clamp-1">
          {event.location}
        </p>

        <div className="flex items-center justify-between mb-4">
          <div className="text-custom-brown font-medium">
            {event.date}
            {event.time && (
              <span className="text-custom-brown font-normal"> • {event.time}</span>
            )}
          </div>
        </div>

        {/* Interested Count */}
        <div className="flex items-center text-[#2E9BDC] text-sm">
          <Star className="w-4 h-4 mr-1 fill-current" />
          <span className="font-medium">
            {event.interested > 0
              ? `${event.interested} Interested`
              : "Be the first to show interest"}
          </span>
        </div>
      </div>
    </div>
  );
};
