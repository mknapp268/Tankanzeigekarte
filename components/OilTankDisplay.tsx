
import React from 'react';
import Tank from './Tank';
import { PercentageIcon, VolumeIcon } from './icons';

interface OilTankDisplayProps {
  currentLiters: number;
  maxLiters: number;
}

const OilTankDisplay: React.FC<OilTankDisplayProps> = ({ currentLiters, maxLiters }) => {
  const fillPercentage = maxLiters > 0 ? (currentLiters / maxLiters) * 100 : 0;
  const formattedPercentage = fillPercentage.toFixed(1);

  return (
    <div className="relative p-4 sm:p-6 bg-slate-800 rounded-xl border border-slate-700 shadow-2xl shadow-slate-950/50">
      <div className="flex items-center justify-center gap-2 sm:gap-4 relative">
        {/* Tank 1 */}
        <Tank fillPercentage={fillPercentage} />

        {/* Connecting Pipe */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-4 sm:h-5 bg-slate-600 border-2 border-slate-500 w-[8%] z-0"></div>

        {/* Tank 2 */}
        <Tank fillPercentage={fillPercentage} />
      </div>

      {/* Info Overlay */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 bg-slate-900/70 backdrop-blur-sm p-3 rounded-lg border border-slate-700">
        <div className="flex items-center gap-2 text-sm sm:text-base">
          <VolumeIcon className="w-5 h-5 text-cyan-400" />
          <span className="font-mono">{currentLiters.toFixed(0)} L</span>
        </div>
        <div className="flex items-center gap-2 text-sm sm:text-base">
          <PercentageIcon className="w-5 h-5 text-green-400" />
          <span className="font-mono">{formattedPercentage}%</span>
        </div>
      </div>
    </div>
  );
};

export default OilTankDisplay;