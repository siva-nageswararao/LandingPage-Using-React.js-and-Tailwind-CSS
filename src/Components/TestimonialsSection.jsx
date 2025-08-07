import React, { useState } from "react";

const testimonials = [
  {
    quote:
      "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.",
    name: "John Smith",
    position: "Marketing Director at XYZ Corp",
  },
  {
    quote:
      "Positivus brought clarity to our strategy and improved our ROI. They’re incredibly easy to work with and deliver great results.",
    name: "Sarah Lee",
    position: "Head of Growth at AlphaTech",
  },
  {
    quote:
      "Their personalized approach helped us connect better with our audience. Excellent experience from start to finish.",
    name: "David Kim",
    position: "CMO at SmartBiz",
  },
];

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const total = testimonials.length;

  const prev = () => {
    setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-16 px-5 md:px-[100px] bg-white text-black">
      {/* Heading */}
      <div className="flex flex-col md:flex-row md:items-start md:gap-10 mb-12">
        <h2 className="text-2xl font-bold">
          <span className="bg-lime-400 px-2 py-1 rounded">Testimonials</span>
        </h2>
        <p className="max-w-[500px] text-base text-gray-700 md:mt-1">
          Hear from Our Satisfied Clients: Read Our Testimonials <br />to Learn More
          about Our Digital Marketing Services
        </p>
      </div>

      {/* Testimonial Section */}
      <div className="bg-black text-white rounded-3xl p-10 flex flex-col gap-6 items-center relative">
        {/* Navigation Arrows */}
        <div className="flex items-center justify-between w-full max-w-4xl">
          <button
            onClick={prev}
            className="text-white text-3xl font-bold hover:text-lime-400 transition"
            aria-label="Previous Testimonial"
          >
            ←
          </button>

          {/* Testimonial Content */}
          <div className="flex-1 px-6">
            <div className="text-center border border-lime-400 p-6 rounded-xl">
              <p className="text-sm mb-6">"{testimonials[currentIndex].quote}"</p>
              <p className="text-lime-400 font-semibold">{testimonials[currentIndex].name}</p>
              <p className="text-sm text-gray-400">{testimonials[currentIndex].position}</p>
            </div>
          </div>

          <button
            onClick={next}
            className="text-white text-3xl font-bold hover:text-lime-400 transition"
            aria-label="Next Testimonial"
          >
            →
          </button>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center gap-2 mt-4">
          {testimonials.map((_, index) => (
            <span
              key={index}
              className={`w-3 h-3 rounded-full border border-white transition ${
                index === currentIndex ? "bg-lime-400" : "bg-white opacity-30"
              }`}
            ></span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
