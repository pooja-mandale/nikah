// g:\weddingTamplates\nikah\src\components\BottomTabs.jsx

import "./BottomTabs.css";

const BottomTabs = ({ activeTab, setActiveTab }) => {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-emerald-950/90 backdrop-blur-md border border-emerald-800/50 shadow-2xl rounded-full px-6 py-3 flex items-center gap-6 z-50">
      <button onClick={() => setActiveTab("hero")} className={`flex flex-col items-center gap-1 ${activeTab === "hero" ? "text-emerald-400" : "text-emerald-200/60"} hover:text-emerald-300 transition-colors`}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path d="M11.47 3.841a.75.75 0 0 1 1.06 0l8.632 9.249c.568.609.209 1.66-.622 1.66h-2.25v5.75a.75.75 0 0 1-.75.75h-3.75a.75.75 0 0 1-.75-.75V15h-3v4.75a.75.75 0 0 1-.75.75H5.25a.75.75 0 0 1-.75-.75V14.75h-2.25c-.831 0-1.19-1.05-.622-1.66l8.632-9.249Z" />
        </svg>
        <span className="text-[10px] font-medium">Home</span>
      </button>
      
      <button onClick={() => setActiveTab("bride")} className={`flex flex-col items-center gap-1 ${activeTab === "bride" ? "text-emerald-400" : "text-emerald-200/60"} hover:text-emerald-300 transition-colors`}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
        </svg>
        <span className="text-[10px] font-medium">Couple</span>
      </button>

      <button onClick={() => setActiveTab("venue")} className={`flex flex-col items-center gap-1 ${activeTab === "venue" ? "text-emerald-400" : "text-emerald-200/60"} hover:text-emerald-300 transition-colors`}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
        </svg>
        <span className="text-[10px] font-medium">Venue</span>
      </button>

      <button onClick={() => setActiveTab("functions")} className={`flex flex-col items-center gap-1 ${activeTab === "functions" ? "text-emerald-400" : "text-emerald-200/60"} hover:text-emerald-300 transition-colors`}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path d="M12.75 12.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM7.5 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM8.25 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM9.75 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM10.5 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM12 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM12.75 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM14.25 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM15 17.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM16.5 15.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM15 12.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM16.5 13.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" />
          <path fillRule="evenodd" d="M6.75 2.25A.75.75 0 0 1 7.5 3v1.5h9V3A.75.75 0 0 1 18 3v1.5h.75a3 3 0 0 1 3 3v11.25a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3V7.5a3 3 0 0 1 3-3H6V3a.75.75 0 0 1 .75-.75Zm13.5 9a1.5 1.5 0 0 0-1.5-1.5H5.25a1.5 1.5 0 0 0-1.5 1.5v7.5a1.5 1.5 0 0 0 1.5 1.5h13.5a1.5 1.5 0 0 0 1.5-1.5v-7.5Z" clipRule="evenodd" />
        </svg>
        <span className="text-[10px] font-medium">Events</span>
      </button>
    </div>
  );
};

export default BottomTabs;
