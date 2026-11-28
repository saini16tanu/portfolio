import type { CSSProperties, ReactNode } from "react";

/** CSS 3D cube. `faces` = 6 nodes (front, right, back, left, top, bottom) or one node used for all. */
export default function Cube({
  size,
  faces,
  duration = 16,
  delay = 0,
  tilt = -18,
  radius = 8,
  faceClass = "",
}: {
  size: number;
  faces: ReactNode[] | ReactNode;
  duration?: number;
  delay?: number;
  tilt?: number;
  radius?: number;
  faceClass?: string;
}) {
  const list = Array.isArray(faces) ? faces : Array.from({ length: 6 }, () => faces);
  const style = {
    "--s": `${size}px`,
    "--dur": `${duration}s`,
    "--delay": `${delay}s`,
    "--tilt": `${tilt}deg`,
    "--r": `${radius}px`,
  } as CSSProperties;
  return (
    <div className="cube" style={style}>
      {list.map((f, i) => (
        <div key={i} className={`face ${faceClass}`}>
          {f}
        </div>
      ))}
    </div>
  );
}
