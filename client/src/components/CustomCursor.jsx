import React, { useEffect, useState } from 'react';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [followerPos, setFollowerPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  useEffect(() => {
    let requestRef;
    const animateFollower = () => {
      setFollowerPos((prev) => ({
        x: prev.x + (position.x - prev.x) * 0.1,
        y: prev.y + (position.y - prev.y) * 0.1,
      }));
      requestRef = requestAnimationFrame(animateFollower);
    };
    requestRef = requestAnimationFrame(animateFollower);
    return () => cancelAnimationFrame(requestRef);
  }, [position]);

  return (
    <>
      <div
        className="cursor"
        style={{ left: `${position.x}px`, top: `${position.y}px` }}
      ></div>
      <div
        className="cursor-follower"
        style={{ left: `${followerPos.x}px`, top: `${followerPos.y}px` }}
      ></div>
    </>
  );
};

export default CustomCursor;
