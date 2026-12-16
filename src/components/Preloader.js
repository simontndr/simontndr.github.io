import { useEffect, useState } from "react";

const Preloader = ({ ready, onComplete }) => {
  const [progress, setProgress] = useState(0);

  // Fake progress up to 90% while waiting
  useEffect(() => {
    if (ready) return;
    const interval = setInterval(() => {
      setProgress((prev) => Math.min(prev + Math.random() * 12, 90));
    }, 150);
    return () => clearInterval(interval);
  }, [ready]);

  // When ready: fill to 100, let the bar animate, then hand off
  useEffect(() => {
    if (!ready) return;
    setProgress(100);
    const timeout = setTimeout(() => onComplete(), 600);
    return () => clearTimeout(timeout);
  }, [ready, onComplete]);

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-moon">
      <h1 className="font-syncopate text-2xl font-bold text-midnight md:text-4xl">
        SIMON TENEDERO
      </h1>

      <p className="mt-6 font-manrope text-sm text-midnight">
        Just a moment, getting things ready...
      </p>

      <div className="bg-gray-500/40 mt-8 h-[2px] w-48 overflow-hidden">
        <div
          className="h-full bg-midnight transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="mt-3 font-manrope text-xs text-midnight/60">{Math.floor(progress)}%</p>
    </div>
  );
};

export default Preloader;
