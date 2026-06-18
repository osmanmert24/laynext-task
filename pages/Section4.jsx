export default function Section4() {
  const StarIcon = () => (
    <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );

  return (
    <section className="py-16 md:py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            What Our Customers <br />
            Have To Say
          </h2>
          <p className="text-gray-500 text-sm md:text-base">
            Here's what our customers say with Bucheen
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          
          <div className="border border-gray-200 rounded-3xl p-6 sm:p-8 flex flex-col justify-between h-full hover:shadow-md transition-all duration-300 hover:scale-[1.02]">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 bg-gray-350 rounded-full flex-shrink-0"></div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">Tasha Wijayanti</h4>
                  <p className="text-gray-400 text-xs">Curug</p>
                </div>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                This Bucheen is so cool, I found the partner I wanted. and it's very easy to use and steady for bcheen. cheers and hopefully many other people can find their partner here
              </p>
            </div>
            <div className="flex gap-1 mt-auto">
              <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between h-full shadow-[0_15px_40px_-15px_rgba(0,0,0,0.1)] relative z-10 md:scale-105 border border-gray-100 hover:shadow-lg transition-all duration-300 hover:scale-[1.05]">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 bg-gray-350 rounded-full flex-shrink-0"></div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">Sizuka engkol</h4>
                  <p className="text-gray-400 text-xs">Indonesia</p>
                </div>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                Very interesting services are provided to customers, access is very fast and we can also see the development of our partners. and the information provided is accurate and genuine.
              </p>
            </div>
            <div className="flex gap-1 mt-auto">
              <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
            </div>
          </div>

          <div className="border border-gray-200 rounded-3xl p-6 sm:p-8 flex flex-col justify-between h-full hover:shadow-md transition-all duration-300 hover:scale-[1.02]">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-10 bg-gray-350 rounded-full flex-shrink-0"></div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">Gundam gandim</h4>
                  <p className="text-gray-400 text-xs">Bulgarian</p>
                </div>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                It's crazy that this application can make me find my soul mate very easily and quickly. the information contained in this buceen is very accurate and really real, not a hoax
              </p>
            </div>
            <div className="flex gap-1 mt-auto">
              <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
