import { EventCard } from "../EventCard";

const TrendingEventsPh = () => {
 
  const events = [
    {
      id: 1,
      title: "TIME Conference 2025",
      location: "Lagos Oriental Hotel",
      date: "Sun, 21 Apr",
      time: "8:30 AM",
      interested: 165,
      image:
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop",
      isFree: false,
      category: "Business",
    },
    {
      id: 2,
      title: "Smart Living Expo Africa",
      location: "Balmoral Conventional Centre, Victoria Island",
      date: "17-18 May",
      time: "",
      interested: 113,
      image:
        "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&h=300&fit=crop",
      isFree: false,
      category: "Technology",
    },
    {
      id: 3,
      title: "Traders Fair 2025 - Nigeria, 5 April, LAGOS (Financial Event)",
      location: "Lagos Continental Hotel",
      date: "Sat, 05 Apr",
      time: "11:30 AM",
      interested: 165,
      image:
        "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop",
      isFree: false,
      category: "Finance",
    }
  ];

  return (
    <section className="py-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-xl md:text-2xl font-bold text-custom-brown mb-8 dark:text-white">
          Trending Events in Port-Harcourt
        </h2>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {events.map((event) => (
          <EventCard event={event} />
        ))}
      </div>
    </section>
  );
};

export default TrendingEventsPh;
