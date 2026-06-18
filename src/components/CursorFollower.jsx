import { useEffect, useRef } from "react";

export default function CursorFollower() {
  const dotRef = useRef(null);

  useEffect(() => {
    let mouseX = 0;
    let mouseY = 0;

    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      currentX += (mouseX - currentX) * 0.15;
      currentY += (mouseY - currentY) * 0.15;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${currentX}px, ${currentY}px)`;
      }

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
<div
  ref={dotRef}
  className="fixed top-0 left-0 w-6 h-6 rounded-full border-2 border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.7)] pointer-events-none z-[9999]"
/>
  );
}