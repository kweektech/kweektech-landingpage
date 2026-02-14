import React from 'react';

const BackgroundOrbs = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-visible">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[100px] animate-float"></div>
        <div className="absolute top-[20%] right-[-5%] w-[400px] h-[400px] bg-purple-600/20 rounded-full blur-[100px] animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-[-20%] left-[20%] w-[600px] h-[600px] bg-pink-600/20 rounded-full blur-[100px] animate-float" style={{ animationDelay: '4s' }}></div>
    </div>
  );
};

export default BackgroundOrbs;
