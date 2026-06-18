export default function Footer() {
  return (
    <footer className="bg-[#FFF5F2] py-12 md:py-16 px-6 md:px-12 lg:px-24 border-t border-[#FFE6E1]">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between gap-12 lg:gap-8">
        
        <div className="max-w-md flex flex-col items-center lg:items-start text-center lg:text-left">
          <h2 className="text-3xl font-bold tracking-tight mb-4">
            <span className="text-[#B3A3FF]">Bu</span>
            <span className="text-[#FF725E]">cheen</span>
          </h2>
          <p className="text-gray-500 text-[15px] leading-relaxed max-w-sm">
            The most accurate and simplest time tracking for all of you. and we have been serving for more than 4 years and have made you happy
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-16 lg:gap-24">
          
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <h3 className="text-[#FF725E] font-semibold text-lg mb-5">About Us</h3>
            <ul className="flex flex-col gap-3 text-sm text-gray-500">
              <li><a href="#" className="hover:text-[#FF725E] transition-colors">Our people</a></li>
              <li><a href="#" className="hover:text-[#FF725E] transition-colors">Our categories</a></li>
              <li><a href="#" className="hover:text-[#FF725E] transition-colors">Contact us</a></li>
              <li><a href="#" className="hover:text-[#FF725E] transition-colors">Testimonial</a></li>
            </ul>
          </div>

          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <h3 className="text-[#FF725E] font-semibold text-lg mb-5">Product</h3>
            <ul className="flex flex-col gap-3 text-sm text-gray-500">
              <li><a href="#" className="hover:text-[#FF725E] transition-colors">Task Management</a></li>
              <li><a href="#" className="hover:text-[#FF725E] transition-colors">Service</a></li>
              <li><a href="#" className="hover:text-[#FF725E] transition-colors">Task Schedule</a></li>
            </ul>
          </div>

          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <h3 className="text-[#FF725E] font-semibold text-lg mb-5">Contact us</h3>
            <ul className="flex flex-col gap-4 text-sm text-gray-500 items-center sm:items-start">
              
              <li className="flex items-center gap-3">
                <svg className="w-[18px] h-[18px] text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.387a12.035 12.035 0 0 1-7.108-7.108c-.155-.44.01-1.29.387-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                </svg>
                <a href="tel:02132584930" className="hover:text-[#FF725E] transition-colors">(021) 3258 4930</a>
              </li>

              <li className="flex items-center gap-3">
                <svg className="w-[18px] h-[18px] text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                </svg>
                <a href="mailto:Pokan@Hola.com" className="hover:text-[#FF725E] transition-colors">Pokan@Hola.com</a>
              </li>

              <li className="flex items-start gap-3 text-left">
                <svg className="w-[18px] h-[18px] text-gray-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                </svg>
                <span className="leading-relaxed">
                  Sukabumi, Jawa Barat<br />
                  Indonesia, IDN
                </span>
              </li>

            </ul>
          </div>

        </div>
      </div>
    </footer>
  );
}
