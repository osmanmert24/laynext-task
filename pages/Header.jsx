import { useState } from 'react'
import '../src/global.css'

export default function Navbar() { 
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative z-50">  
      <div className="flex p-6 md:p-8 items-center justify-between max-w-7xl mx-auto">
        <div className="">
          <h1 className="text-3xl md:text-4xl font-bold">
            <span className="section-card-2-color">Bu</span>
            <span className="primary">cheen</span>
          </h1>
        </div>

        <div className="hidden md:flex gap-8 text-gray-500 font-medium">
          <ul><a className="hover:text-[#FF725E] transition-colors" href="#home">Home</a></ul>
          <ul><a className="hover:text-[#FF725E] transition-colors" href="#service">Service</a></ul>
          <ul><a className="hover:text-[#FF725E] transition-colors" href="#about">About</a></ul>
          <ul><a className="hover:text-[#FF725E] transition-colors" href="#pricing">Pricing</a></ul>
          <ul><a className="hover:text-[#FF725E] transition-colors" href="#support">Support</a></ul>
        </div>    

        <div className="hidden md:flex gap-4">
          <button className="border border-[#FF725E] text-[#FF725E] font-medium px-6 py-2 rounded-full hover:bg-[#FF725E]/5 transition-all duration-200 cursor-pointer">
            Sign In
          </button>
          <button className="bg-[#FF725E] border border-[#FF725E] text-white font-medium px-6 py-2 rounded-full hover:bg-[#e65e4b] hover:border-[#e65e4b] transition-all duration-200 cursor-pointer">
            Sign Up
          </button>
        </div>     

        <div className="md:hidden flex items-center">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="text-gray-700 hover:text-[#FF725E] focus:outline-none cursor-pointer p-2"
            aria-label="Toggle Menu"
          >
            {isOpen ? (
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      <div 
        className={`md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 transition-all duration-300 ease-in-out origin-top ${
          isOpen ? 'opacity-100 scale-y-100 visible' : 'opacity-0 scale-y-95 invisible'
        }`}
      >
        <div className="flex flex-col p-6 gap-6 text-gray-600 font-medium items-center">
          <a className="hover:text-[#FF725E] transition-colors py-2 w-full text-center border-b border-gray-50" onClick={() => setIsOpen(false)} href="#home">Home</a>
          <a className="hover:text-[#FF725E] transition-colors py-2 w-full text-center border-b border-gray-50" onClick={() => setIsOpen(false)} href="#service">Service</a>
          <a className="hover:text-[#FF725E] transition-colors py-2 w-full text-center border-b border-gray-50" onClick={() => setIsOpen(false)} href="#about">About</a>
          <a className="hover:text-[#FF725E] transition-colors py-2 w-full text-center border-b border-gray-50" onClick={() => setIsOpen(false)} href="#pricing">Pricing</a>
          <a className="hover:text-[#FF725E] transition-colors py-2 w-full text-center border-b border-gray-50" onClick={() => setIsOpen(false)} href="#support">Support</a>
          
          <div className="flex flex-col gap-3 w-full mt-4">
            <button className="w-full text-center border border-[#FF725E] text-[#FF725E] font-medium py-3 rounded-full hover:bg-[#FF725E]/5 transition-all cursor-pointer">
              Sign In
            </button>
            <button className="w-full text-center bg-[#FF725E] text-white font-medium py-3 rounded-full hover:bg-[#e65e4b] transition-all cursor-pointer">
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}