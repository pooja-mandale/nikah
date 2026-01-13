// g:\weddingTamplates\nikah\src\components\Functions.jsx

import Footer from "./Footer";
import "./Functions.css";

const Functions = () => {
  return <>
    <section id="functions" className="relative py-24 px-6">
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
      
      <div className="relative z-10">
        <h2 className="text-4xl md:text-5xl font-serif text-center text-white mb-16 animate-fade-in-up">Wedding Events</h2>
        
        <div className="flex flex-wrap justify-center gap-8 max-w-6xl mx-auto">
        
        {/* Nikah Card */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden w-full md:w-96 border border-gray-100 hover:shadow-2xl transition-all duration-300 group animate-fade-in-up delay-100">
          <div className="h-48 bg-emerald-100 relative overflow-hidden">
             <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-1X3MJ-ji-_oXSaUNVWXf9Nr5yaZi-ia-Yw&s" alt="Nikah" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
             <div className="absolute inset-0 bg-emerald-900/20 group-hover:bg-emerald-900/10 transition-colors"></div>
             <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-xs font-bold text-emerald-700 uppercase tracking-wider">Ceremony</div>
          </div>
          <div className="p-8 text-center">
            <h3 className="text-3xl font-bold text-gray-800 mb-2 font-serif">Nikah</h3>
            <p className="text-emerald-600 font-medium mb-6">12 June 2026</p>
            <div className="space-y-2 text-gray-600 text-sm">
                <p><strong>Venue:</strong> Masjid Name</p>
                <p><strong>Time:</strong> 5:00 PM</p>
            </div>
          </div>
        </div>

        {/* Walima Card */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden w-full md:w-96 border border-gray-100 hover:shadow-2xl transition-all duration-300 group animate-fade-in-up delay-200">
          <div className="h-48 bg-emerald-100 relative overflow-hidden">
             <img src="https://t3.ftcdn.net/jpg/18/06/77/24/240_F_1806772468_2oOYnVEWtRIz4WpKEbtclh5L3j5f508i.jpg" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
             <div className="absolute inset-0 bg-emerald-900/20 group-hover:bg-emerald-900/10 transition-colors"></div>
             <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-xs font-bold text-emerald-700 uppercase tracking-wider">Reception</div>
          </div>
          <div className="p-8 text-center">
            <h3 className="text-3xl font-bold text-gray-800 mb-2 font-serif">Walima</h3>
            <p className="text-emerald-600 font-medium mb-6">13 June 2026</p>
            <div className="space-y-2 text-gray-600 text-sm">
                <p><strong>Venue:</strong> Banquet Hall Name</p>
                <p><strong>Time:</strong> 8:00 PM</p>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
    <Footer />
  </>;
};

export default Functions;
