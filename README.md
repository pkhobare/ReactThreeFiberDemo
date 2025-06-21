# React Three Fiber Demo - Vibe Coding Case Study with Cursor

A dynamic 3D scene built with React Three Fiber, featuring interactive torus geometries and real-time UI controls. This project showcases advanced React patterns and the power of AI-assisted development with Cursor.

## 🎮 Features

- **Interactive 3D Scene**: Rotate camera with mouse, hover effects on geometries
- **Dynamic Torus Management**: Add/remove torus geometries at random positions
- **Real-time Color Control**: Live color picker for new torus geometries
- **Environment Presets**: Multiple lighting environments (sunset, dawn, night, etc.)
- **Click-to-Remove**: Click on any torus to remove it from the scene
- **Live Statistics**: Real-time torus count display

## 🚀 Quick Start

```bash
cd my-r3f-app
npm install
npm run dev
```

Visit `http://localhost:5173` to explore the interactive 3D scene.

## 🛠️ Tech Stack

- **React 18** - UI framework
- **React Three Fiber** - 3D rendering
- **@react-three/drei** - 3D utilities and helpers
- **Leva** - Real-time UI controls
- **Vite** - Build tool and dev server

## 🧠 Vibe Coding Case Study: React/Leva Integration

This project demonstrates a collaborative development session using Cursor, showcasing how AI-assisted coding can tackle complex React patterns and integration challenges.

### The Challenge: Dynamic Values in Leva Button Callbacks

We encountered a classic React closure problem when trying to use dynamic color values from Leva controls in button callbacks.

#### Initial Approach (❌ Failed)
```jsx
// This doesn't work due to closure capturing stale values
useControls({
  "Actions": folder({
    addRandomTorus: button(() => addRandomTorus(torusSettings.newTorusColor)),
  }),
});
```

#### Problem Analysis
The button callback was created once during component render and captured the initial value of `torusSettings.newTorusColor`. Even when the color changed in the Leva panel, the callback still referenced the old captured value.

#### Solution Evolution

**Attempt 1: State + useEffect (❌ Complex)**
```jsx
const [selectedColor, setSelectedColor] = useState("#ff6b6b");

useEffect(() => {
  setSelectedColor(torusSettings.newTorusColor);
}, [torusSettings.newTorusColor]);
```

**Attempt 2: Value Ref (❌ Still Indirect)**
```jsx
const currentColorRef = useRef("#ff6b6b");

useEffect(() => {
  currentColorRef.current = torusSettings.newTorusColor;
}, [torusSettings.newTorusColor]);
```

**Final Solution: Callback Ref (✅ Elegant)**
```jsx
const addRandomTorusRef = useRef();

const createAddRandomTorus = useCallback((color) => {
  return () => {
    // Function with current color
  };
}, []);

useEffect(() => {
  addRandomTorusRef.current = createAddRandomTorus(torusSettings.newTorusColor);
}, [torusSettings.newTorusColor, createAddRandomTorus]);

useControls({
  "Actions": folder({
    addRandomTorus: button(() => {
      if (addRandomTorusRef.current) {
        addRandomTorusRef.current();
      }
    }),
  }),
});
```

### Key Insights from Our Session

1. **Closure Awareness**: Understanding when React closures capture stale values
2. **Ref Patterns**: Using refs to store mutable values that don't trigger re-renders
3. **Callback Ref Pattern**: Storing the callback function itself in a ref for dynamic updates
4. **Leva Integration**: Proper patterns for integrating dynamic values with Leva controls

### Development Workflow with Cursor

Our session demonstrated effective AI-assisted development:

1. **Problem Identification**: Quickly recognizing the closure issue
2. **Iterative Solutions**: Trying multiple approaches and learning from each
3. **Pattern Recognition**: Identifying the callback ref as the optimal solution
4. **Code Quality**: Maintaining clean, readable code throughout iterations

### Technical Patterns Discovered

#### Callback Ref Pattern
```jsx
// Store callback in ref
const callbackRef = useRef();

// Update callback when dependencies change
useEffect(() => {
  callbackRef.current = createCallback(currentValue);
}, [currentValue, createCallback]);

// Use callback from ref
const handleClick = () => callbackRef.current?.();
```

#### Leva Integration Best Practices
- Use refs for dynamic values in button callbacks
- Separate value controls from action controls
- Leverage `useCallback` for performance optimization
- Monitor changes with `useEffect` for debugging

## 🎯 Learning Outcomes

This case study highlights several important React concepts:

1. **Closure Behavior**: How React captures values in closures
2. **Ref Usage**: When and how to use refs effectively
3. **Callback Patterns**: Creating dynamic callbacks with current values
4. **UI Library Integration**: Best practices for integrating external UI libraries

## 🔧 Project Structure

```
my-r3f-app/
├── src/
│   ├── App.jsx          # Main application with 3D scene
│   ├── components/
│   │   └── Box.jsx      # Interactive torus component
│   └── App.css          # Styling for full-viewport canvas
├── package.json         # Dependencies and scripts
└── vite.config.js       # Vite configuration
```

## 🎨 UI Controls

The app features a comprehensive Leva control panel:

- **Torus Settings**: Color picker for new torus geometries
- **Scene Settings**: Environment preset selection
- **Actions**: Add/remove/reset torus buttons
- **Stats**: Live torus count display

## 🚀 Future Enhancements

Potential additions to explore:
- Animation controls for torus rotation
- Physics simulation with @react-three/rapier
- Custom shader materials
- Particle effects
- Audio-reactive elements

## 🤝 Contributing

This project serves as a learning resource for React Three Fiber and AI-assisted development. Feel free to experiment with the code and explore new features!

---

*Built with ❤️ using Cursor AI and React Three Fiber*
