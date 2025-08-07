import React, { useState } from "react";

const WorkingProcess = () => {
  const [active, setActive] = useState(1);

  const toggle = (index) => {
    setActive((prev) => (prev === index ? null : index));
  };

  return (
    <section className="py-16 px-5 md:px-[100px] bg-white text-black">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start md:gap-10 mb-8">
        <h2 className="text-2xl font-bold text-center md:text-left">
          <span className="bg-lime-400 px-2 py-1 rounded">
            Our Working Process
          </span>
        </h2>
        <p className="text-base text-gray-700 mt-3 md:mt-0 text-center md:text-left">
          Step-by-Step Guide to Achieving <br />
          Your Business Goals
        </p>
      </div>

      {/* Accordion */}
      <div className="flex flex-col gap-6">
        {/* Step 1 */}
        <div
          onClick={() => toggle(1)}
          className={`rounded-2xl border border-black p-6 cursor-pointer shadow-md transition duration-300 ${
            active === 1 ? "bg-lime-400" : "bg-white"
          }`}
        >
          <p className={`text-sm mb-4 ${active === 1 ? "block" : "hidden"} text-black`}>
            During the initial consultation, we will discuss your business goals and objectives,
            target audience, and current marketing efforts. This will allow us to understand your
            needs and tailor our services to best fit your requirements.
          </p>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <span className="text-2xl font-extrabold">01</span>
              <h3 className="text-lg font-semibold">Consultation</h3>
            </div>
            <span className="text-3xl font-bold">
              {active === 1 ? "−" : "+"}
            </span>
          </div>
        </div>

        {/* Step 2 */}
        <div
          onClick={() => toggle(2)}
          className={`rounded-2xl border border-black p-6 cursor-pointer shadow-md transition duration-300 ${
            active === 2 ? "bg-lime-400" : "bg-white"
          }`}
        >
          <p className={`text-sm mb-4 ${active === 2 ? "block" : "hidden"} text-black`}>
            Our team performs market research and develops a strategic plan customized for your brand,
            ensuring it aligns with your objectives and reaches the right audience effectively.
          </p>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <span className="text-2xl font-extrabold">02</span>
              <h3 className="text-lg font-semibold">Research and Strategy Development</h3>
            </div>
            <span className="text-3xl font-bold">
              {active === 2 ? "−" : "+"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkingProcess;
