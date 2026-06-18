import React from 'react';
import Feature1 from '../assets/Group 9061.png';

export default function FeaturesSection() {
  return (
    <section className="py-12 md:py-20 px-6 lg:px-24 bg-white">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 max-w-7xl mx-auto items-center">
        
        <div className="basis-1/2 flex justify-center">
          <img 
            src={Feature1} 
            alt="Feature 1" 
            className="w-full max-w-sm sm:max-w-md object-contain opacity-80" 
          />
        </div>

        <div className="basis-1/2 flex flex-col gap-6 items-center lg:items-start text-center lg:text-left lg:pl-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-gray-900">
            Find Match Now and <br />
            Develop Your Feelings
          </h2>

          <p className="text-gray-500 text-sm sm:text-base leading-relaxed max-w-md">
            There are so many platforms from this Pokan to make a task manager manage all your time, the data needed is very useful. and we have it all to get you to be successful
          </p>

          <button className="bg-[#FF725E] text-white px-8 py-3 rounded-xl w-max font-medium hover:opacity-90 transition mt-2 cursor-pointer shadow-md">
            Read More
          </button>
        </div>
        
      </div>
    </section>
  )
}
