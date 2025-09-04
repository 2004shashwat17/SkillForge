import React, { useEffect, useState } from "react";

const CustomCursor = () => {
  const [positions, setPositions] = useState<{ x: number; y: number }[]>([
    { x: 0, y: 0 }, // main bubble
    { x: 0, y: 0 }, // 2nd bubble
    { x: 0, y: 0 }, // 3rd bubble
  ]);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      const newPos = { x: e.clientX, y: e.clientY };

      // update positions with trailing effect
      setPositions((prev) => {
        const updated = [...prev];
        updated[0] = newPos; // main cursor
        for (let i = 1; i < updated.length; i++) {
          updated[i] = {
            x: prev[i - 1].x,
            y: prev[i - 1].y,
          };
        }
        return updated;
      });
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      {positions.map((pos, idx) => (
        <div
          key={idx}
          className={`
            pointer-events-none fixed top-0 left-0 z-[9999] 
            rounded-full 
            bg-white border border-white shadow-lg
            animate-pulse
          `}
          style={{
            width: idx === 0 ? "24px" : idx === 1 ? "16px" : "10px",
            height: idx === 0 ? "24px" : idx === 1 ? "16px" : "10px",
            opacity: idx === 0 ? 0.9 : idx === 1 ? 0.6 : 0.4,
            transform: `translate(${pos.x - 12}px, ${pos.y - 12}px)`,
            transition: `transform ${0.1 + idx * 0.15}s ease-out`,
            boxShadow: "0 0 15px rgba(255,255,255,0.6)",
          }}
        ></div>
      ))}
    </>
  );
};

export default CustomCursor;
