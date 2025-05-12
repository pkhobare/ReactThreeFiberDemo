import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import Box from "./components/Box";

export default function App() {
  return (
    <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
      <ambientLight intensity={0.2} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <Environment preset="sunset" />
      <OrbitControls />

      {/* Create multiple boxes in 3D space */}
      <Box position={[-7, 7, 0]} color="orange" />
      <Box position={[0, 0, 0]} color="skyblue" />
      <Box position={[7, 7, 0]} color="limegreen" />
    </Canvas>
  );
}

