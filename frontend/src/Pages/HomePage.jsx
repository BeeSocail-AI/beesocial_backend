import EventCategories from "../components/homepages/EventCategories";
import EventHostLanding from "../components/homepages/EventHostLanding";
import HeroHeader from "../components/homepages/HeroHeader";
import PersonalizationSection from "../components/homepages/PersonalizationSection";
import TrendingEvents from "../components/homepages/TrendingEvents";
import TrendingEventsAbuja from "../components/homepages/TrendingEventsAbuja";
import TrendingEventsPh from "../components/homepages/TrendingEventsPh";

const HomePage = () => {
  return (
    <>
      <div className="max-w-7xl mx-auto px-8">
        <HeroHeader />
        <EventCategories />
        <TrendingEvents />
      </div>
      <div className="bg-[#F8F8FA]">
        <PersonalizationSection />
      </div>
      <div className="max-w-7xl mx-auto px-8">
        <TrendingEventsAbuja />
        <TrendingEventsPh />
      </div>
      <EventHostLanding />
    </>
  );
};

export default HomePage;
