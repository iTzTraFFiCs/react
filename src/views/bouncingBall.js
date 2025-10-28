import React, { useState, useEffect, useRef } from "react";

function BouncingBall() {
  const ballRef = useRef(null);
  const [y, setY] = useState(0);         // aktuelle Y-Position
  const [vy, setVy] = useState(0);       // Geschwindigkeit
  const gravity = 0.5;                   // Gravitation
  const bounceFactor = 0.7;              // bei Aufprall: Geschwindigkeit reduziert

  useEffect(() => {
    let animationFrameId;

    const animate = () => {
      setY(prevY => {
        let newY = prevY + vy;
        let newVy = vy + gravity;

        // Boden erreicht? (z. B. bei 300px)
        if (newY > 300) {
          newY = 300;
          newVy = -newVy * bounceFactor;
        }

        setVy(newVy);
        return newY;
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [vy]);

  const ballStyle = {
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    backgroundColor: "red",
    position: "absolute",
    top: `${y}px`,
    left: "50%",
    transform: "translateX(-50%)",
  };

  return <div ref={ballRef} style={ballStyle}></div>;
}

export default BouncingBall;
