import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const NotFoundPage = () => {
  const navigateBack = useNavigate();

  const handleGoBack = () => {
    navigateBack(-1);
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 flex items-center justify-center px-4">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-20 h-20 bg-yellow-200 rounded-full opacity-20 animate-bounce"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-orange-200 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute bottom-32 left-1/4 w-12 h-12 bg-amber-200 rounded-full opacity-25 animate-bounce delay-300"></div>
        <div className="absolute bottom-20 right-1/3 w-8 h-8 bg-yellow-300 rounded-full opacity-40 animate-pulse delay-500"></div>
      </div>

      <div className="relative text-center max-w-2xl mx-auto">
        {/* 404 Number with Bee Theme */}
        <div className="relative mb-8">
          <h1 className="text-8xl md:text-9xl font-bold text-transparent bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text leading-none">
            404
          </h1>
          {/* Floating Bee Icon */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-bounce">
            <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-2xl">🐝</span>
            </div>
          </div>
        </div>

        {/* Error Message */}
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Oops! Event Not Found
          </h2>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
            Looks like this event flew away! The page you're looking for doesn't
            exist or has been moved to a different hive.
          </p>
        </div>

        {/* Back Button */}
        <button
          onClick={handleGoBack}
          className="inline-flex items-center px-6 py-3 bg-white hover:bg-gray-50 text-gray-700 font-medium rounded-full shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Go Back
        </button>

        <div className="mt-12 p-6 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-2xl border-l-4 border-yellow-400">
          <p className="text-gray-700 font-medium flex items-center justify-center">
            <span className="text-2xl mr-3">🍯</span>
            "Even busy bees sometimes lose their way, but they always find their
            hive!"
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
