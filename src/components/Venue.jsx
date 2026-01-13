// g:\weddingTamplates\nikah\src\components\Venue.jsx

import Footer from "./Footer";
import "./Venue.css";

const Venue = () => {
  return <>
    <section id="venue" className="relative py-24 px-6 flex items-center justify-center min-h-[80vh]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
            src="https://images.unsplash.com/photo-1542042956-669e22670b05?q=80&w=2070&auto=format&fit=crop" 
            alt="Mosque Background" 
            className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-emerald-900/60 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-3xl w-full bg-white/95 backdrop-blur-md p-10 md:p-16 rounded-3xl shadow-2xl border border-white/20 text-center animate-fade-in-up">
        <div className="inline-block p-3 rounded-full bg-emerald-50 mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-emerald-700">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
            </svg>
        </div>
        
        <h2 className="text-4xl md:text-5xl font-serif text-gray-800 mb-8">Nikah Ceremony</h2>
        
        <div className="space-y-6 text-lg text-gray-600">
          <div className="flex flex-col items-center">
            <span className="text-sm uppercase tracking-widest text-emerald-700 font-bold mb-1">Location</span>
            <p className="text-2xl font-medium text-gray-800">Grand Masjid Name</p>
            <p>Area, City, Country</p>
          </div>
          
          <div className="w-full h-px bg-gray-200 max-w-xs mx-auto"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <span className="text-sm uppercase tracking-widest text-emerald-700 font-bold mb-1">Date</span>
                <p className="text-xl font-medium text-gray-800">Friday, 12 June 2026</p>
            </div>
            <div>
                <span className="text-sm uppercase tracking-widest text-emerald-700 font-bold mb-1">Time</span>
                <p className="text-xl font-medium text-gray-800">After Asr Prayer</p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-gray-100">
          <p className="text-3xl text-emerald-800 font-arabic mb-2">اِنْ شَاءَ اللّٰه</p>
          <p className="text-sm text-gray-400 uppercase tracking-widest">In Shaa Allah</p>
        </div>
        
        <button className="mt-8 px-8 py-3 bg-emerald-700 text-white rounded-full font-medium hover:bg-emerald-800 transition-colors shadow-lg shadow-emerald-200">
            View Map
        </button>
      </div>
    </section>
    <Footer />
  </>;
};

export default Venue;
