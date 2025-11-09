
import React from 'react';

interface SliderProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Slider: React.FC<SliderProps> = (props) => {
  return (
    <input
      type="range"
      {...props}
      className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:bg-cyan-400 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-cyan-500/50"
    />
  );
};

export default Slider;
