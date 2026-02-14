import React from 'react';

const SubtleBackground = () => {
  return (
    <div className="fixed inset-0 z-0 w-full h-full overflow-hidden bg-[#050505] pointer-events-none">
      {/* Noise Texture Overlay - Increased opacity slightly */}
      <div 
        className="absolute inset-0 opacity-[0.05] mix-blend-overlay z-20"
        style={{ 
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` 
        }}
      ></div>

      {/* Deep Gradient Shapes - Enhanced Visibility & Animation */}
      
      {/* Top Right - Stronger Blue/Purple */}
      <div className="absolute -top-[10%] -right-[10%] w-[70vw] h-[70vw] rounded-full bg-gradient-to-b from-blue-600/20 via-purple-900/20 to-transparent blur-[100px] opacity-80 animate-float"></div>

      {/* Bottom Left - Stronger Cyan/Blue */}
      <div className="absolute -bottom-[10%] -left-[10%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-t from-cyan-900/20 via-blue-900/20 to-transparent blur-[100px] opacity-70 animate-float" style={{ animationDelay: '3s' }}></div>
      
      {/* Center Top - Subtle Highlight */}
      <div className="absolute top-[10%] left-[30%] w-[40vw] h-[40vw] rounded-full bg-purple-500/10 blur-[120px] opacity-50 animate-pulse" style={{ animationDuration: '8s' }}></div>
    </div>
  );
};
export default SubtleBackground;