
import React from 'react';
import { Link } from 'react-router-dom';
import { RobotIcon } from './Navbar';

const BrandHeader: React.FC = () => {
  return (
    <div className="fixed top-8 left-10 z-[150] pointer-events-auto">
      <Link to="/" className="flex items-center gap-3 group">
        <div className="relative">
          <div className="absolute inset-0 bg-[#FF3131]/20 blur-xl rounded-full scale-0 group-hover:scale-150 transition-transform duration-500"></div>
          <RobotIcon className="h-7 w-auto relative z-10 transition-transform group-hover:scale-110" />
        </div>
        <span className="text-2xl font-black outfit tracking-tighter text-white select-none">renta</span>
      </Link>
    </div>
  );
};

export default BrandHeader;
