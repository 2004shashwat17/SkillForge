import React, { useEffect } from "react";

const ClickEffect = () => {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const burst = document.createElement("span");
      burst.className =
        "pointer-events-none absolute w-6 h-6 rounded-full bg-blue-500/60 animate-burst";
      burst.style.left = `${e.pageX - 12}px`; // center effect
      burst.style.top = `${e.pageY - 12}px`;

      document.body.appendChild(burst);

      // Remove after animation
      setTimeout(() => {
        burst.remove();
      }, 600); // same duration as burst animation
    };

    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, []);

  return null;
};

export default ClickEffect;
