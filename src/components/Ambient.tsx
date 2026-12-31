import React from 'react';

// Fixed brutalist grid + subtle dark vignette + soft lime rim ambiance.
const Ambient = () => {
  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0">
      {/* Fine architectural grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)',
          backgroundSize: '84px 84px',
        }}
      />
      {/* Subtle top-center atmospheric glow */}
      <div
        className="absolute -top-48 left-1/2 -translate-x-1/2 w-[900px] h-[560px]"
        style={{
          background:
            'radial-gradient(closest-side, rgba(198,255,0,0.075), transparent)',
          filter: 'blur(36px)',
        }}
      />
      {/* Subtle vignette to anchor the poster */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 75% at 50% 42%, transparent 35%, rgba(7,7,9,0.72) 100%)',
        }}
      />
    </div>
  );
};

export default Ambient;
