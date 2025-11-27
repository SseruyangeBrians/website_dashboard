import type { Component } from "solid-js";
import HeroPopup from "././features/dashboard/components/PopUp/PopUp";



const App: Component = () => {
  return (
    <div class="p-6 min-h-screen bg-gray-100">
      <h1 class="text-2xl font-bold mb-6">Popup Page</h1>
    
      <HeroPopup />
    </div>
  );
};

export default App;

