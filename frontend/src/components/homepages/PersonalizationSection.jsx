import React, { useState } from "react";

const PersonalizationSection = () => {
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [showMore, setShowMore] = useState(false);

  const interests = [
    "Comedy",
    "Food",
    "Education",
    "Pop",
    "Design",
    "R&B",
    "Hip Hop/Rap",
    "Film",
    "Personal health",
    "Blues & Jazz",
    "Travel",
    "Yoga",
    "Startups & Small Business",
    "Classical",
    "Mental health",
    "TV",
    "Sports",
    "Technology",
    "Art",
    "Photography",
    "Gaming",
    "Fashion",
    "History",
    "Science",
    "Literature",
    "Cooking",
    "Fitness",
  ];

  const visibleInterests = showMore ? interests : interests.slice(0, 17);

  const toggleInterest = (interest) => {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((item) => item !== interest)
        : [...prev, interest]
    );
  };

  return (
    <section className="py-16 max-w-7xl mx-auto px-8">
      <div className="mb-12">
        <h2 className="text-lg md:text-2xl font-bold text-custom-brown mb-4">
          Let's make it personal
        </h2>
        <p className="text-lg text-custom-gray">
          Select your interests to get event suggestions based on what you love
        </p>
      </div>

      {/* Interest Tags */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-3">
          {visibleInterests.map((interest) => (
            <button
              key={interest}
              onClick={() => toggleInterest(interest)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 border-2 ${
                selectedInterests.includes(interest)
                  ? "bg-amber-500 text-white border-amber-500 shadow-md transform scale-105"
                  : "bg-white text-custom-gray border-[#E7E7E7] hover:bg-gray-200 hover:border-gray-300"
              }`}
            >
              {interest}
            </button>
          ))}

          {/* Show More Button */}
          {!showMore && (
            <button
              onClick={() => setShowMore(true)}
              className="px-6 py-3 rounded-full text-sm font-medium border-2 border-custom-yellow text-custom-gray bg-white hover:bg-amber-50 transition-all duration-200"
            >
              Show More
            </button>
          )}
        </div>

        {/* Show Less Button */}
        {showMore && (
          <div className="flex justify-center mt-4">
            <button
              onClick={() => setShowMore(false)}
              className="px-6 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors duration-200"
            >
              Show Less
            </button>
          </div>
        )}
      </div>

      {/* Selected Count */}
      {selectedInterests.length > 0 && (
        <div className="text-center mb-6">
          <p className="text-gray-600">
            {selectedInterests.length} interest
            {selectedInterests.length !== 1 ? "s" : ""} selected
          </p>
        </div>
      )}

      {/* Selected Interests Preview */}
      {selectedInterests.length > 0 && (
        <div className="mb-8 p-6 bg-gray-50 rounded-2xl">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Your Selected Interests:
          </h3>
          <div className="flex flex-wrap gap-2">
            {selectedInterests.map((interest) => (
              <span
                key={interest}
                className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-amber-100 text-amber-800"
              >
                {interest}
                <button
                  onClick={() => toggleInterest(interest)}
                  className="ml-2 text-amber-600 hover:text-amber-800 font-bold"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Get Started Button */}
      <div className="flex">
        <button className="bg-custom-yellow hover:bg-yellow-500 text-custom-gray font-medium px-4 py-3 rounded-full text-lg transition-all duration-200">
          Get Started
        </button>
      </div>
    </section>
  );
};

export default PersonalizationSection;
