import React from "react";

const ServicesSection = () => {
  return (
    <section className="py-16 px-5 md:px-[100px] bg-white text-black">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-start md:gap-10 mb-8">
        <h2 className="text-2xl font-bold text-center md:text-left">
          <span className="bg-lime-400 px-2 py-1 rounded">Services</span>
        </h2>
        <p className="max-w-[500px] text-base text-gray-700 mt-3 md:mt-0 md:gap-2 text-center md:text-left">
          At our digital marketing agency, we offer a range of services to help
          businesses grow and succeed online. These services include:
        </p>
      </div>

      {/* Service Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* SEO Card */}
        <div className="bg-gray-100 rounded-xl p-6 border border-black shadow-md hover:shadow-lg transition flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-semibold mb-4">
              <span className="bg-lime-400 px-2 py-1 rounded">
                Search engine optimization
              </span>
            </h3>
            <img
              src="service-img-1.png"
              alt="SEO"
              className="w-36 h-36 mx-auto my-6 object-contain"
            />
          </div>
          <div className="flex items-center space-x-2 mt-auto">
            <span className="w-6 h-6 flex items-center justify-center bg-black text-white rounded-full">
              ↗
            </span>
            <p className="text-sm text-black">Learn more</p>
          </div>
        </div>

        {/* PPC Card */}
        <div className="bg-lime-400 rounded-xl p-6 border border-black shadow-md hover:shadow-lg transition flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-semibold mb-4">
              <span className="bg-white px-2 py-1 rounded">
                Pay-per-click advertising
              </span>
            </h3>
            <img
              src="service-img-2.png"
              alt="PPC"
              className="w-36 h-36 mx-auto my-6 object-contain"
            />
          </div>
          <div className="flex items-center space-x-2 mt-auto">
            <span className="w-6 h-6 flex items-center justify-center bg-black text-white rounded-full">
              ↗
            </span>
            <p className="text-sm text-black">Learn more</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
