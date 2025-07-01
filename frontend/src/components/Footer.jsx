const Footer = () => {
  return (
    <footer className="bg-custom-orange text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center">
              <img
                src="images/beeSocial.png"
                alt="bee social logo"
                className="w-38 h-16"
              />
            </div>
            <p className="text-white text-xl font-medium leading-relaxed">
              Go-to place to discover events for more than 1M people in Nigeria
            </p>
          </div>

          {/* Use BeeSocial Section */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Use BeeSocial</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="#"
                  className="text-gray-200 hover:text-white transition-colors duration-200"
                >
                  List Your Event
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-200 hover:text-white transition-colors duration-200"
                >
                  Promote Your Event
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-200 hover:text-white transition-colors duration-200"
                >
                  Pricing Plans
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-200 hover:text-white transition-colors duration-200"
                >
                  Event Ticketing
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-200 hover:text-white transition-colors duration-200"
                >
                  Event Manager
                </a>
              </li>
            </ul>
          </div>

          {/* Find Events Section */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Find Events</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="#"
                  className="text-gray-200 hover:text-white transition-colors duration-200"
                >
                  Browse Online Events
                </a>
              </li>
            </ul>
          </div>

          {/* Connect With Us Section */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Connect With Us</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="#"
                  className="text-gray-200 hover:text-white transition-colors duration-200"
                >
                  Report This Event
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-200 hover:text-white transition-colors duration-200"
                >
                  Help Center
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-200 hover:text-white transition-colors duration-200"
                >
                  Terms
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-200 hover:text-white transition-colors duration-200"
                >
                  Privacy
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="bg-custom-dark-orange py-4">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-lg text-[#373737] font-medium">
            © Copyright 2025. All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
