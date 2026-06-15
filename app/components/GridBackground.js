"use client";
import React from "react";

export default function GridBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Soft ambient glow in the background */}
      <div 
        className="absolute inset-0"
        style={{
          background: "radial-gradient(circle at 50% 45%, rgba(142, 245, 211, 0.08) 0%, transparent 65%)",
        }}
      />

      {/* Perspective Container */}
      <div 
        className="absolute inset-0" 
        style={{ 
          perspective: "900px",
          perspectiveOrigin: "50% 35%",
          maskImage: "linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 1) 30%, rgba(0, 0, 0, 0.9) 70%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to top, transparent 0%, rgba(0, 0, 0, 1) 30%, rgba(0, 0, 0, 0.9) 70%, transparent 100%)",
        }}
      >
        {/* Tilting Grid Plane */}
        <div 
          className="absolute w-[300vw] h-[300vh] -left-[100vw] -top-[100vh] origin-center"
          style={{
            transform: "rotateX(68deg)",
            backgroundImage: `
              linear-gradient(to right, rgba(142, 245, 211, 0.075) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(142, 245, 211, 0.075) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
            animation: "gridMoveDiagonal 24s linear infinite",
          }}
        />
      </div>
    </div>
  );
}

