import { useState, useEffect, useRef, useCallback } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { useControls, button, folder } from "leva";
import Box from "./components/Box";
import "./App.css";

export default function App() {
  const [torusGeometries, setTorusGeometries] = useState([
    { id: 1, position: [-7, 7, 0], color: "orange" },
    { id: 2, position: [0, 0, 0], color: "skyblue" },
    { id: 3, position: [7, 7, 0], color: "limegreen" },
  ]);

  const [showInstructions, setShowInstructions] = useState(true);
  const addRandomTorusRef = useRef();

  // Hide instructions after 10 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowInstructions(false);
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  // Function to remove a torus by ID
  const removeTorus = (id) => {
    setTorusGeometries(prev => prev.filter(torus => torus.id !== id));
  };

  // UI Controls with folders for better organization
  const torusSettings = useControls({
    "Torus Settings": folder({
      newTorusColor: {
        value: "#ff6b6b",
        label: "New Torus Color",
      },
    }),
  });

  // Create the addRandomTorus function with current color
  const createAddRandomTorus = useCallback((color) => {
    return () => {
      const randomPosition = [
        (Math.random() - 0.5) * 20, // x: -10 to 10
        (Math.random() - 0.5) * 20, // y: -10 to 10
        (Math.random() - 0.5) * 10, // z: -5 to 5
      ];
      
      console.log("Adding torus with color:", color); // Debug log
      console.log("Color type:", typeof color); // Debug log
      
      const newTorus = {
        id: Date.now(),
        position: randomPosition,
        color: color,
      };
      
      console.log("New torus object:", newTorus); // Debug log
      
      setTorusGeometries(prev => [...prev, newTorus]);
    };
  }, []);

  // Update the callback ref whenever the color changes
  useEffect(() => {
    addRandomTorusRef.current = createAddRandomTorus(torusSettings.newTorusColor);
    console.log("Callback updated with color:", torusSettings.newTorusColor);
  }, [torusSettings.newTorusColor, createAddRandomTorus]);

  const { environmentPreset } = useControls({
    "Scene Settings": folder({
      environmentPreset: {
        value: "sunset",
        options: ["sunset", "dawn", "night", "warehouse", "forest", "apartment", "studio", "city", "park", "lobby"],
        label: "Environment",
      },
    }),
  });

  // Function to clear all torus
  const clearAllTorus = () => {
    setTorusGeometries([]);
  };

  // Function to reset to original
  const resetToOriginal = () => {
    setTorusGeometries([
      { id: 1, position: [-7, 7, 0], color: "orange" },
      { id: 2, position: [0, 0, 0], color: "skyblue" },
      { id: 3, position: [7, 7, 0], color: "limegreen" },
    ]);
  };

  // Button controls and stats - using callback ref
  useControls({
    "Actions": folder({
      addRandomTorus: button(() => {
        console.log("Button clicked! Using callback from ref");
        if (addRandomTorusRef.current) {
          addRandomTorusRef.current();
        }
      }),
      clearAllTorus: button(clearAllTorus),
      resetToOriginal: button(resetToOriginal),
    }),
    "Stats": folder({
      torusCount: {
        value: torusGeometries.length,
        label: "Torus Count",
        readonly: true,
      },
    }),
  });

  return (
    <div className="canvas-container">
      {showInstructions && (
        <div className="instructions">
          <h3>🎮 Interactive 3D Scene</h3>
          <ul>
            <li><strong>Mouse:</strong> Click & drag to rotate camera</li>
            <li><strong>Hover:</strong> Over torus to see effects</li>
            <li><strong>Click:</strong> On torus to remove it</li>
            <li><strong>UI Panel:</strong> Use controls on the right</li>
          </ul>
        </div>
      )}
      
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
        <ambientLight intensity={0.2} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <Environment preset={environmentPreset} />
        <OrbitControls />

        {/* Render all torus geometries dynamically */}
        {torusGeometries.map((torus) => (
          <Box 
            key={torus.id}
            id={torus.id}
            position={torus.position} 
            color={torus.color}
            onRemove={removeTorus}
          />
        ))}
      </Canvas>
    </div>
  );
}

