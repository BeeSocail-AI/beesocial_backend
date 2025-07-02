import React from "react";

const EventCategories = () => {
  const categories = [
    {
      id: 1,
      name: "Business",
      image:
       "images/image9.png",
      bgColor: "bg-blue-100",
    },
    {
      id: 2,
      name: "Music",
      image:
        "images/image10.png",
      bgColor: "bg-amber-100",
    },
    {
      id: 3,
      name: "Parties",
      image:
       "images/image11.png",
      bgColor: "bg-purple-100",
    },
    {
      id: 4,
      name: "Cooking",
      image:
      "images/image12.png",
      bgColor: "bg-orange-100",
    },
    {
      id: 5,
      name: "Festivals",
      image:
      "images/image13.png",
      bgColor: "bg-pink-100",
    },
    {
      id: 6,
      name: "All Categories",
      image:
       "images/image10.png",
      bgColor: "bg-pink-100",
    },
  ];

  return (
    <section className="py-5">
      <div className="mb-12">
        <h2 className="text-xl md:text-2xl font-semibold text-custom-brown mb-2 dark:text-white">
          Lagos's Most Loved
        </h2>
      </div>

      <div className="flex items-center  justify-between gap-8 scrollbar-hide">
        {/* Category Cards */}
        {categories.map((category) => (
          <div
            key={category.id}
            className="flex flex-col items-center group cursor-pointer flex-shrink-0"
          >
            <div className="relative mb-4">
              <div className="w-32 h-32 md:w-44 md:h-44 rounded-full overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
            </div>
            <h3 className="text-lg md:text-xl font-medium text-black dark:text-white text-center group-hover:text-custom-dark-orange transition-colors duration-200">
              {category.name}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EventCategories;
