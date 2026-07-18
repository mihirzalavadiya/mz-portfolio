import React from 'react';

// Fixed ambient background: masked dot-grid + soft color glows.
const Ambient = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          maskImage:
            'radial-gradient(ellipse 100% 70% at 50% 0%, black 30%, transparent 75%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 100% 70% at 50% 0%, black 30%, transparent 75%)',
        }}
      />
      <div
        className="absolute -top-64 left-1/2 -translate-x-1/2 w-[900px] h-[600px]"
        style={{
          background:
            'radial-gradient(closest-side, rgba(124,116,255,0.20), transparent)',
          filter: 'blur(20px)',
        }}
      />
      <div
        className="absolute top-[900px] -right-52 w-[600px] h-[600px]"
        style={{
          background:
            'radial-gradient(closest-side, rgba(90,200,250,0.10), transparent)',
        }}
      />
    </div>
  );
};

export default Ambient;
