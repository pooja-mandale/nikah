// import Navbar from "./components/Navbar";
// import Hero from "./components/Hero";
// import BrideGroom from "./components/BrideGroom";
// import Venue from "./components/Venue";
// import Functions from "./components/Functions";
// import BottomTabs from "./components/BottomTabs";
// import MusicPlayer from "./components/MusicPlayer";

import { useState } from "react";
import BottomTabs from "./components/BottomTabs";
import BrideGroom from "./components/BrideGroom";
import Functions from "./components/Functions";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Venue from "./components/Venue";

const App = () => {
  const [activeTab, setActiveTab] = useState("hero");

  return (
    <div className="font-sans text-gray-800 antialiased selection:bg-rose-200 selection:text-rose-900">
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        {activeTab === "hero" && <Hero />}
        {activeTab === "bride" && <BrideGroom />}
        {activeTab === "venue" && <Venue />}
        {activeTab === "functions" && <Functions />}
      </div>
      {/* <MusicPlayer /> */}
      <BottomTabs activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default App;
