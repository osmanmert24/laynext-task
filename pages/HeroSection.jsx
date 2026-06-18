

export default function HeroSection() {
  return (
    <section className="hero-section-bg py-12 md:py-20 px-6 lg:px-24 overflow-hidden">
      <div className="flex flex-col lg:flex-row max-w-7xl mx-auto items-center gap-12 lg:gap-0">
        
        <div className="basis-1/2 flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="flex flex-col gap-6 items-center lg:items-start">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-gray-900">
              Find <span className="primary">Match Now</span><br />
              and Grow Your<br />
              Feelings
            </h1>
            
            <p className="text-gray-500 text-sm sm:text-base leading-relaxed max-w-md">
              There are so many platforms from this Pokan to make a task manager manage all your time, the data needed is very useful. and we have it all to get you to be successful
            </p>

            <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center bg-white rounded-2xl p-2 w-full sm:w-max shadow-sm border border-gray-100 gap-2 sm:gap-0">
              <div className="flex items-center justify-between px-6 py-2 sm:py-0 cursor-pointer text-gray-600 hover:text-gray-900">
                <span>Male</span>
                <svg className="w-4 h-4 ml-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
              </div>

              <div className="hidden sm:block w-px h-6 bg-gray-200"></div>
              <div className="block sm:hidden h-px w-full bg-gray-100"></div>

              <div className="flex items-center justify-between px-6 py-2 sm:py-0 cursor-pointer text-gray-600 hover:text-gray-900">
                <span>Female</span>
                <svg className="w-4 h-4 ml-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
              </div>

              <button className="bg-[#FF725E] text-white px-8 py-3 rounded-xl sm:ml-2 font-medium hover:opacity-90 transition cursor-pointer w-full sm:w-auto">
                Find Now
              </button>
            </div>
          </div>
        </div>   

        {/* Mockups section */}
        <div className="hidden lg:flex basis-1/2 w-full relative justify-center items-center h-[600px]">
          {/* Card 1 (Behind) */}
          <div className="absolute left-0 bottom-10 w-[260px] h-[520px] bg-[#FFAB9F] rounded-[32px] overflow-hidden shadow-xl z-0 border-[6px] border-white/50">
            <div className="absolute bottom-0 w-full bg-white rounded-t-[32px] p-6 text-center flex flex-col items-center">
              <h3 className="text-[#FF725E] font-bold text-[18px] mb-2 leading-tight">Find Your Dream<br/>Partner Now</h3>
              <p className="text-gray-400 text-xs mb-5 font-medium">Find your partner now, all<br/>easy with us.</p>
              
              <div className="flex gap-1.5 mb-6">
                <span className="w-1.5 h-1.5 bg-gray-300 rounded-full"></span>
                <span className="w-1.5 h-1.5 bg-gray-300 rounded-full"></span>
                <span className="w-4 h-1.5 bg-[#FF725E] rounded-full"></span>
              </div>
              
              <button className="w-full bg-[#FF725E] text-white py-3.5 rounded-xl font-medium text-sm hover:opacity-90 transition shadow-lg shadow-[#FF725E]/30 cursor-pointer">
                Get Started
              </button>
            </div>
          </div>

          {/* Card 2 (Front) */}
          <div className="absolute right-[5%] top-4 w-[280px] bg-white rounded-[32px] shadow-[0_20px_50px_rgb(0,0,0,0.1)] z-10 rotate-[12deg] p-5 flex flex-col gap-5 border border-gray-100">
            
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#FFAB9F] flex-shrink-0"></div>
              <div>
                <h4 className="font-bold text-[15px] text-gray-800 tracking-tight">Hello Naida</h4>
                <p className="text-[11px] text-gray-400 font-medium tracking-wide">Find Your Love Now</p>
              </div>
            </div>

            <div className="bg-[#FFAB9F] rounded-[20px] p-3 shadow-sm">
              <div className="bg-white rounded-xl flex items-center p-2.5 mb-3 shadow-sm">
                <div className="flex-1 flex justify-between items-center px-1 text-[13px] text-gray-600 border-r border-gray-200">
                  <span>Male</span> 
                  <svg className="w-3 h-3 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" /></svg>
                </div>
                <div className="flex-1 flex justify-between items-center px-1 pl-3 text-[13px] text-gray-600">
                  <span>Female</span> 
                  <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" /></svg>
                </div>
              </div>
              <button className="w-[85%] mx-auto block bg-[#FF725E] text-white py-2.5 rounded-xl text-[13px] font-semibold hover:opacity-90 transition shadow-md cursor-pointer">
                Find Now
              </button>
            </div>

            {/* Event Dating Section */}
            <div>
              <h4 className="font-bold text-[15px] mb-3 text-gray-800">Event Dating</h4>
              <div className="flex gap-3">
                <div className="flex-1">
                  <div className="h-28 bg-[#FFAB9F] rounded-2xl mb-2"></div>
                  <div className="text-[10px] text-gray-500 font-medium">Wedding party</div>
                </div>
                <div className="flex-1">
                  <div className="h-28 bg-[#B3A3FF] rounded-2xl mb-2"></div>
                  <div className="text-[10px] text-gray-500 font-medium">Birthday Dinda p</div>
                </div>
              </div>
            </div>

            {/* Most Popular Section */}
            <div className="pb-2">
              <h4 className="font-bold text-[15px] mb-3 text-gray-800">Most Popular</h4>
              <div className="flex -space-x-3">
                <div className="h-10 w-10 rounded-full border-[3px] border-white bg-blue-200 z-[4]"></div>
                <div className="h-10 w-10 rounded-full border-[3px] border-white bg-red-200 z-[3]"></div>
                <div className="h-10 w-10 rounded-full border-[3px] border-white bg-yellow-200 z-[2]"></div>
                <div className="h-10 w-10 rounded-full border-[3px] border-white bg-purple-200 z-[1]"></div>
              </div>
            </div>
            
          </div>
        </div>

      </div>
    </section>
  )
}