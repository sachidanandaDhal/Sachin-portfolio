import { motion } from "framer-motion"
import { Canvas } from "@react-three/fiber"
import { OrbitControls, MeshDistortMaterial, Sphere } from "@react-three/drei"
import { useStore } from "../store/useStore"

export default function Hero() {
  const { theme } = useStore()
  
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
          <ambientLight intensity={1.5} />
          <directionalLight position={[2, 1, 1]} />
          <Sphere visible args={[1, 100, 200]} scale={2}>
            <MeshDistortMaterial
              color={theme === 'dark' ? "#c084fc" : "#aa3bff"}
              attach="material"
              distort={0.4}
              speed={1.5}
            />
          </Sphere>
          <OrbitControls enableZoom={false} />
        </Canvas>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-h mb-4">
            Hi, I'm <span className="text-accent bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-blue-500">Sachin</span> 🚀
          </h1>
          <p className="text-xl md:text-2xl text-secondary max-w-2xl mx-auto opacity-80 mb-8">
            A Creative Full Stack Developer building futuristic web experiences with React, Three.js, and Modern Design.
          </p>
          
          <div className="flex gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-accent text-white rounded-full font-bold shadow-lg shadow-purple-500/20"
            >
              View Projects
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-accent text-accent rounded-full font-bold backdrop-blur-sm"
            >
              Contact Me
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute top-20 left-20 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
    </section>
  )
}
