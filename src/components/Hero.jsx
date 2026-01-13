// g:\weddingTamplates\nikah\src\components\Hero.jsx

import Footer from "./Footer";
import "./Hero.css";
// import couple from "../assets/couple.jpg";

const Hero = () => {
  return <>
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center text-center p-6 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1542042956-669e22670b05?q=80&w=2070&auto=format&fit=crop" 
          alt="Mosque Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-emerald-900/60 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-2xl mx-auto">
        <p className="text-3xl text-emerald-100 mb-4 font-serif animate-fade-in-up">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
        <p className="text-xs md:text-sm text-emerald-200 mb-10 tracking-[0.3em] uppercase animate-fade-in-up delay-100">In the name of Allah, the Most Gracious, the Most Merciful</p>

        <div className="border-y border-emerald-200/30 py-8 mb-10 bg-black/20 backdrop-blur-sm rounded-lg animate-fade-in-up delay-200">
            <h1 className="text-5xl md:text-7xl font-bold text-white font-serif tracking-tight">Nikah Mubarak</h1>
            <p className="text-xl text-emerald-100 mt-4 font-serif">Save the Date</p>
        </div>

        <div className="max-w-lg mx-auto animate-fade-in-up delay-300">
            <p className="text-lg md:text-xl text-emerald-50 italic leading-relaxed font-serif">
            “And among His signs is that He created for you spouses so that you may
            find peace in them.”  
            </p>
            <span className="block mt-4 text-emerald-300 font-medium text-sm tracking-widest uppercase">— Qur’an 30:21</span>
        </div>
      </div>
    </section>
      <Footer/>
  </>
};

export default Hero;
