export default function HowItWorksSection() {
  const steps = [
    {
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />,
      text: "Find your dating relationship in app and waiting until you get a notification. have a good relationship its started"
    },
    {
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />,
      text: "Dating with benefits and you redefine the expectations of a perfect relationship with your partner"
    },
    {
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />,
      text: "Ideal relationship makes your online dating relationship run more smoothly using this app"
    }
  ];

  return (
    <section className="py-16 px-6 md:py-24 md:px-12 bg-white">
      <div className="flex flex-col lg:flex-row max-w-6xl mx-auto items-center gap-12 lg:gap-16">
        
        {/* Left Column: Steps */}
        <div className="w-full lg:w-1/2 flex flex-col gap-10 text-center lg:text-left items-center lg:items-start">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 lg:pr-10 leading-tight">
            How It Works To Find Your Relationship
          </h2>

          <div className="space-y-8 w-full max-w-lg">
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4">
                <div className="w-14 h-14 shrink-0 rounded-full bg-orange-100 flex justify-center items-center text-orange-400 shadow-sm">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {step.icon}
                  </svg>
                </div>
                <p className="text-gray-500 pt-1 text-sm sm:text-base leading-relaxed">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full lg:w-1/2 flex justify-center mt-6 lg:mt-0">
          <div className="relative w-full max-w-md h-[380px] sm:h-[400px] bg-gradient-to-tr from-[#FFF8F7] to-[#FFEBE8] rounded-[40px] flex items-center justify-center overflow-hidden border border-orange-100/50 shadow-inner">

            <div className="absolute w-[280px] h-[280px] rounded-full border border-orange-200/20 animate-pulse"></div>
            <div className="absolute w-[180px] h-[180px] rounded-full border border-orange-200/40"></div>

            
            <div className="absolute left-[12%] sm:left-[15%] top-[20%] flex flex-col items-center gap-2 z-10 hover:scale-105 transition duration-300">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#FFAB9F] border-4 border-white shadow-lg overflow-hidden flex items-center justify-center">

                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/40 mt-6 sm:mt-8"></div>
              </div>
              <span className="bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[10px] sm:text-xs font-semibold text-gray-700 shadow-sm border border-gray-100">David, 28</span>
            </div>

            <div className="absolute flex items-center justify-center w-[35%] h-[3px] bg-gradient-to-r from-[#FFAB9F] to-[#B3A3FF]">
              <div className="w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center border border-pink-100 animate-bounce">
                <svg className="w-4.5 h-4.5 text-red-500 fill-current" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
              </div>
            </div>

            <div className="absolute right-[12%] sm:right-[15%] top-[20%] flex flex-col items-center gap-2 z-10 hover:scale-105 transition duration-300">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#B3A3FF] border-4 border-white shadow-lg overflow-hidden flex items-center justify-center">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/40 mt-6 sm:mt-8"></div>
              </div>
              <span className="bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-[10px] sm:text-xs font-semibold text-gray-700 shadow-sm border border-gray-100">Sarah, 26</span>
            </div>

            <div className="absolute bottom-[8%] bg-white/95 backdrop-blur-sm px-5 py-2.5 rounded-2xl shadow-xl border border-orange-50 flex items-center gap-3 transition hover:translate-y-[-2px] duration-300">
              <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-xs">
                98%
              </div>
              <div>
                <h4 className="font-bold text-gray-800 text-xs sm:text-sm">Perfect Match!</h4>
                <p className="text-[9px] sm:text-[10px] text-gray-400">You both love music & hiking</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
