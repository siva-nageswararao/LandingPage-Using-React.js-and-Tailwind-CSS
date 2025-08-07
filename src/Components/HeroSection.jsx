import React from "react";

const HeroSection = () => {
  return (
    <section className="bg-white text-black py-20 px-5 md:px-[100px]">
      <div className="flex flex-col md:flex-row items-center gap-10">
        
        {/* Left Content */}
        <div className="md:w-1/2 flex flex-col items-center md:items-start w-full">
          {/* Heading */}
          <h1 className="text-4xl md:text-5xl font-Poppins leading-tight mb-6 order-1">
            Navigating the <br />
            digital landscape <br /> for success
          </h1>

          {/* Image for Mobile Only */}
          <div className="w-full md:hidden order-2 mb-6">
            <img
              src="img-1.png"
              alt="Hero"
              className="w-full max-w-md mx-auto"
            />
          </div>

          {/* Paragraph + Button */}
          <div className="order-3 text-center md:text-left">
            <p className="text-gray-700 mb-8">
              Our digital marketing agency helps businesses<br /> grow and succeed online through a range of <br />services including SEO, PPC, social media marketing,<br /> and content creation.
            </p>
            <div className="flex justify-center md:justify-start gap-4">
              <button className="bg-black text-white py-2 px-6 rounded hover:bg-gray-800">
                Book a consultation
              </button>
            </div>
          </div>
        </div>

        {/* Image for Desktop Only */}
        <div className="md:w-1/2 hidden md:block">
          <img
            src="img-1.png"
            alt="Hero"
            className="w-full max-w-md mx-auto"
          />
        </div>
      </div>

      {/* Client Logos */}
      <div className="mt-20 flex justify-center flex-wrap gap-20 opacity-100 px-4">
        <img src="amazon.png" alt="Amazon" className="h-14" />
        <img src="dribbble.png" alt="Dribbble" className="h-14" />
        <img src="hubspot.png" alt="Hubspot" className="h-14" />
        <img src="notion.png" alt="Notion" className="h-14" />
        <img src="netflix.png" alt="Netflix" className="h-14" />
        <img src="zoom.png" alt="Zoom" className="h-14" />
      </div>
    </section>
  );
};

export default HeroSection;
