# ReactThreeFiberDemo

A sample React Three Fiber (R3F) application demonstrating 3D graphics and interactive elements in the browser. This project showcases the power of combining React with Three.js through the React Three Fiber library.

## 🎯 Features

- **Interactive 3D Scene**: Three rotating torus geometries in different colors
- **Mouse Interaction**: Hover effects that scale and change colors of 3D objects
- **Orbit Controls**: Click and drag to rotate the camera around the scene
- **Dynamic Lighting**: Ambient and directional lighting with environment mapping
- **Real-time Animation**: Continuous rotation animation using React Three Fiber's `useFrame` hook

## 🛠️ Tech Stack

- **React 19** - UI framework
- **React Three Fiber** - React renderer for Three.js
- **Three.js** - 3D graphics library
- **@react-three/drei** - Useful helpers for React Three Fiber
- **Vite** - Build tool and development server
- **Leva** - GUI controls for debugging

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (version 16 or higher)
- **npm** (comes with Node.js)

You can check your versions with:
```bash
node --version
npm --version
```

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd ReactThreeFiberDemo
```

### 2. Navigate to the App Directory

```bash
cd my-r3f-app
```

### 3. Install Dependencies

```bash
npm install
```

> **Note**: You may see some peer dependency warnings related to React version compatibility. These are warnings and won't prevent the app from running.

### 4. Start the Development Server

```bash
npm run dev
```

The application will start and be available at:
- **Local**: http://localhost:5173/
- **Network**: Use `--host` flag to expose to your network

### 5. Open Your Browser

Navigate to `http://localhost:5173/` to see the 3D scene in action!

## 🎮 How to Use

Once the app is running, you can:

- **Rotate the Camera**: Click and drag to orbit around the 3D scene
- **Interact with Objects**: Hover over the torus geometries to see them scale up and change color
- **Watch Animations**: Observe the continuous rotation of all 3D objects

## 📁 Project Structure

```
my-r3f-app/
├── src/
│   ├── components/
│   │   └── Box.jsx          # Interactive 3D torus component
│   ├── App.jsx              # Main application component
│   ├── main.jsx             # Application entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── package.json             # Dependencies and scripts
└── vite.config.js          # Vite configuration
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔧 Development

### Adding New 3D Objects

To add new 3D objects to the scene, create new components in the `src/components/` directory and import them in `App.jsx`.

### Modifying the Scene

The main scene is configured in `App.jsx` where you can:
- Adjust camera position and field of view
- Modify lighting setup
- Add or remove 3D objects
- Change environment presets

### Customizing Interactions

The `Box.jsx` component demonstrates:
- Using `useFrame` for animations
- Handling mouse interactions
- Managing component state
- Applying dynamic materials and scaling

## 🐛 Troubleshooting

### Common Issues

1. **Port Already in Use**: If port 5173 is busy, Vite will automatically try the next available port
2. **Peer Dependency Warnings**: These are normal and won't affect functionality
3. **Performance Issues**: Ensure your browser supports WebGL

### Getting Help

If you encounter issues:
1. Check that all dependencies are installed correctly
2. Ensure you're using a modern browser with WebGL support
3. Check the browser console for any error messages

## 📚 Learn More

- [React Three Fiber Documentation](https://docs.pmnd.rs/react-three-fiber)
- [Three.js Documentation](https://threejs.org/docs/)
- [@react-three/drei Helpers](https://github.com/pmndrs/drei)
- [Vite Documentation](https://vitejs.dev/)

## 🤝 Contributing

Feel free to fork this project and experiment with:
- Adding new 3D geometries
- Implementing physics
- Creating more complex interactions
- Adding sound effects
- Optimizing performance

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
