// g:\weddingTamplates\nikah\src\components\BrideGroom.jsx

import Footer from "./Footer";
import "./BrideGroom.css";
// import bride from "../assets/bride.jpg";
// import groom from "../assets/groom.jpg";

const BrideGroom = () => {
  return <>
    <section id="bride" className="py-24 px-6 relative overflow-hidden">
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

      <h2 className="text-4xl md:text-5xl font-serif text-center text-white mb-16 relative z-10 animate-fade-in-up">The Happy Couple</h2>
      
      <div className="flex flex-col md:flex-row justify-center items-center gap-12 max-w-5xl mx-auto relative z-10">
        
        <div className="group bg-white p-8 rounded-[2rem] shadow-xl text-center w-full md:w-96 border border-emerald-100 hover:border-emerald-300 transition-all duration-300 hover:-translate-y-2 animate-fade-in-up delay-100">
          <div className="relative w-48 h-48 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-emerald-300 animate-spin-slow"></div>
            <img src="https://pxcollections.co.in/wp-content/uploads/2025/07/islamic-girl-pic-stylish-instagram-hijab-dp.jpg" alt="Bride" className="w-full h-full rounded-full object-cover border-4 border-white shadow-lg" />
          </div>
          <h3 className="text-3xl font-bold text-gray-800 mb-2 font-serif">Bride Name</h3>
          <div className="w-16 h-1 bg-emerald-500 mx-auto mb-4 rounded-full"></div>
          <p className="text-gray-500 text-sm uppercase tracking-wider mb-1">Daughter of</p>
          <p className="text-gray-700 font-medium">Mr. & Mrs. [Name]</p>
        </div>

        <div className="text-4xl text-emerald-200 font-serif italic animate-fade-in-up delay-200">&</div>

        <div className="group bg-white p-8 rounded-[2rem] shadow-xl text-center w-full md:w-96 border border-emerald-100 hover:border-emerald-300 transition-all duration-300 hover:-translate-y-2 animate-fade-in-up delay-300">
          <div className="relative w-48 h-48 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-emerald-300 animate-spin-slow"></div>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGmVjxSjOl6ROx_VHy14mgdOytFRbnW70kmw&s" alt="Groom" className="w-full h-full rounded-full object-cover border-4 border-white shadow-lg" />
          </div>
          <h3 className="text-3xl font-bold text-gray-800 mb-2 font-serif">Groom Name</h3>
          <div className="w-16 h-1 bg-emerald-500 mx-auto mb-4 rounded-full"></div>
          <p className="text-gray-500 text-sm uppercase tracking-wider mb-1">Son of</p>
          <p className="text-gray-700 font-medium">Mr. & Mrs. [Name]</p>
        </div>
      </div>
    </section>
    <Footer />
  </>;
};

export default BrideGroom;
