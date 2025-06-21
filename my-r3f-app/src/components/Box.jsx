import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";

export default function Box({ position, color, onRemove, id }) {
  const ref = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame(() => {
    ref.current.rotation.x += 0.1;
    ref.current.rotation.y += 0.1;
    ref.current.rotation.z += 0.05;
  });

  const handleClick = (event) => {
    event.stopPropagation();
    if (onRemove) {
      onRemove(id);
    }
  };

  return (
    <mesh
      ref={ref}
      position={position}
      scale={hovered ? 2 : 1}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={handleClick}
    >
      <torusGeometry />
      <meshStandardMaterial color={hovered ? "hotpink" : color} />
    </mesh>
  );
}
