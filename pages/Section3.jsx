import img3 from '../assets/Group.png';
import img1 from '../assets/Layer 1.png';
import img2 from '../assets/Group 2.png';

export default function Section3() {
  return (
    <section className="py-16 md:py-24 px-6 section-3-bg">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Most Popular In This Week
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-lg mx-auto leading-relaxed">
            There are so many platforms from this Pokan to make a task manager manage all your time, the data needed is very useful. and we have it all to get you to be successful
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-center md:items-start gap-8 md:gap-6">
          
          <div className="w-full max-w-sm md:w-80 bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.02]">
            <div className="bg-[#FFDFDA] h-64 flex justify-center items-end">
              <img src={img1} alt="Javar Saripun" className="h-[90%] object-contain" />
            </div>
            <div className="p-6">
              <h3 className="font-bold text-2xl text-gray-900 mb-2">Javar Saripun</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                A man who is ideal for all women. Javar is very handsome and attractive with a very friendly and kind nature. Javar is also a person who excels in the field of music.
              </p>
            </div>
          </div>

          <div className="w-full max-w-sm md:w-80 bg-white rounded-3xl overflow-hidden shadow-sm md:mt-8 hover:shadow-md transition-all duration-300 hover:scale-[1.02]">
            <div className="bg-[#B3A3FF] h-64 flex justify-center items-end">
              <img src={img2} alt="Fausiah Fera" className="h-[90%] object-contain" />
            </div>
            <div className="p-6">
              <h3 className="font-bold text-2xl text-gray-900 mb-2">Fausiah Fera</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Fera is a student from one of the famous universities in Tokyo and she is a very famous and very beautiful woman.
              </p>
            </div>
          </div>

          <div className="w-full max-w-sm md:w-80 bg-white rounded-3xl overflow-hidden shadow-sm md:mt-16 hover:shadow-md transition-all duration-300 hover:scale-[1.02]">
            <div className="bg-[#FFEACC] h-64 flex justify-center items-end">
              <img src={img3} alt="Shreryl Olap" className="h-[90%] object-contain" />
            </div>
            <div className="p-6">
              <h3 className="font-bold text-2xl text-gray-900 mb-2">Shreryl Olap</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Olap is a very sweet woman with curly and blonde hair which makes her very beautiful and sweet. He works in the field of music, which is famous in Indonesia.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
