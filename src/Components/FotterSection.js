import React from "react";
import { FaLinkedinIn, FaTwitter, FaFacebookF } from "react-icons/fa";

const FooterSection = () => {
  return (
    <footer className="bg-[#191A23] text-white w-full max-w-[1440px] mx-auto px-[20px] md:px-[100px] pt-[50px] pb-[30px] rounded-t-[20px] flex flex-col gap-[40px]">
      
      {/* Header Section: Logo + Links + Socials */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        {/* Logo */}
        <div className="text-2xl font-semibold">★ Positivus</div>

        {/* Navigation + Socials */}
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 w-full md:w-auto">
          <div className="flex flex-wrap gap-6 text-sm text-white font-medium">
            <a href="#">About us</a>
            <a href="#">Services</a>
            <a href="#">Use Cases</a>
            <a href="#">Pricing</a>
            <a href="#">Blog</a>
          </div>

          <div className="flex gap-4 text-white text-lg">
            <FaLinkedinIn className="hover:text-[#B9FF66] cursor-pointer" />
            <FaFacebookF className="hover:text-[#B9FF66] cursor-pointer" />
            <FaTwitter className="hover:text-[#B9FF66] cursor-pointer" />
          </div>
        </div>
      </div>

      {/* Contact and Subscribe Section */}
      <div className="flex flex-col md:flex-row justify-between gap-10 items-start">
        
        {/* Contact Info */}
        <div className="flex flex-col gap-3 text-sm text-white">
          <span className="bg-[#B9FF66] text-black px-3 py-1 rounded font-semibold w-fit">
            Contact us:
          </span>
          <p>Email: info@positivus.com</p>
          <p>Phone: 555-567-8901</p>
          <p>
            Address: 1234 Main St <br />
            Moonstone City, Stardust State 12345
          </p>
        </div>

        {/* Subscribe Form with rounded box */}
        <div className="bg-[#2C2D34] p-4 md:p-9 rounded-[20px] w-full md:w-[400px] flex flex-col md:flex-row items-center gap-4">
          <input
            type="email"
            placeholder="Email"
            className="flex-1 w-full p-3 px-4 border border-white bg-transparent rounded-lg text-white placeholder-gray-400 text-sm"
          />
          <button className="bg-[#B9FF66] text-black px-6 py-3 rounded-[12px] text-base font-medium w-full md:w-auto text-center hover:brightness-110 transition">
            Subscribe to news
          </button>

        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4">
          <p>© 2025 Positivus. All Rights Reserved.</p>
            <a href="#" className="hover:text-white">
              Privacy Policy
            </a>
          </div>
      </div>
    </footer>
  );
};

export default FooterSection;
