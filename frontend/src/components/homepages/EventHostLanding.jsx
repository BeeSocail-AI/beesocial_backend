function EventHostLanding() {
    return (
      <div className="bg-custom-light-pink flex items-center justify-center py-16">
        <div className="text-center max-w-md w-full">
          {/* Main heading */}
          <h1 className="text-2xl md:text-4xl font-medium text-custom-gray mb-6 leading-tight">
            Do you host events?
          </h1>
          
          {/* Subheading */}
          <p className="text-lg md:text-xl text-gray-600 mb-12 font-light">
            Let's make it happen
          </p>
          
          {/* CTA Button */}
          <button className="bg-custom-yellow hover:bg-custom-yellow/45 text-custom-gray font-medium py-2 px-8 rounded-lg text-lg transition-all duration-200">
            Create an Event
          </button>
        </div>
        
    
      </div>
    );
  }

  export default EventHostLanding;