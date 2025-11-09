
import React, { useState } from 'react';
import OilTankDisplay from './components/OilTankDisplay';
import Slider from './components/Slider';
import { FuelIcon } from './components/icons';

const App: React.FC = () => {
  const TANK_CAPACITY_LITERS = 1500;
  const TOTAL_CAPACITY_LITERS = TANK_CAPACITY_LITERS * 2;
  
  const [oilLevelLiters, setOilLevelLiters] = useState(2250);

  const handleSliderChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setOilLevelLiters(Number(event.target.value));
  };

  return (
    <main className="bg-slate-900 min-h-screen flex flex-col items-center justify-center p-4 font-sans text-slate-200">
      <div className="w-full max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-cyan-400 tracking-tight">
            Heizöl Tankverbund
          </h1>
          <p className="text-slate-400 mt-2">Visualisierung des Füllstands</p>
        </header>

        <OilTankDisplay
          currentLiters={oilLevelLiters}
          maxLiters={TOTAL_CAPACITY_LITERS}
        />

        <div className="mt-8 p-6 bg-slate-800/50 rounded-xl border border-slate-700">
          <div className="flex justify-between items-center mb-4">
             <div className="flex items-center space-x-2">
               <FuelIcon className="w-6 h-6 text-amber-400" />
               <label htmlFor="oilLevel" className="font-medium text-lg">
                Füllstand anpassen
               </label>
            </div>
            <span className="px-3 py-1 text-sm font-semibold bg-slate-700 rounded-full w-28 text-center">
              {oilLevelLiters} L
            </span>
          </div>
          <Slider
            id="oilLevel"
            min={0}
            max={TOTAL_CAPACITY_LITERS}
            value={oilLevelLiters}
            onChange={handleSliderChange}
            step={10}
          />
        </div>
      </div>
       <footer className="text-center mt-12 text-slate-500 text-sm">
        <p>Entwickelt als Home Assistant Kachel.</p>
      </footer>
    </main>
  );
};

export default App;
