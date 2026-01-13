// g:\weddingTamplates\nikah\src\components\Footer.jsx


const Footer = () => {
  return (
    <footer className="bg-emerald-950 text-emerald-100 py-12 px-6 pb-24 text-center relative overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto animate-fade-in-up">
        <h2 className="text-3xl font-serif mb-6">Thank You</h2>
        <p className="text-emerald-200/80 mb-8 max-w-lg mx-auto">
          We look forward to celebrating this joyous occasion with you. Your presence means the world to us.
        </p>
        
        <div className="flex justify-center gap-6 mb-10">
           <span className="text-emerald-400 font-medium tracking-widest uppercase text-sm">#NikahMubarak</span>
        </div>

        <div className="w-full h-px bg-emerald-900 max-w-xs mx-auto mb-8"></div>
        
        <p className="text-xs text-emerald-600">
          © 2026 Wedding Invitation. All rights reserved.
          <br /> Developed by Pooja Mandale
        </p>
      </div>
      
      {/* Decorative background */}
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-emerald-900/20 rounded-full blur-3xl"></div>
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-emerald-800/10 rounded-full blur-3xl"></div>
    </footer>
  );
};

export default Footer;
