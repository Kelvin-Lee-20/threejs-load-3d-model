import { Canvas, useLoader, useFrame } from '@react-three/fiber'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { useRef } from 'react';
import { OrbitControls } from '@react-three/drei'

function AnimatedBox() {
  const gltf = useLoader(GLTFLoader, '/scene.gltf')
  const boxRef = useRef();
  useFrame(() => {
    boxRef.current.rotation.y += 0.005
  })
  return <primitive rotation={[0, 0, 0]} scale={[1.5, 1.5, 1.5]} object={gltf.scene} ref={boxRef}/>
}

function App() {
  return (
    <>
      <div id="canvas-container">
        <Canvas>
          <AnimatedBox/>
          <ambientLight intensity={Math.PI / 6} />
          <directionalLight intensity={Math.PI} position={[2,5,1]} />
          <OrbitControls enableRotate={true} enableZoom={true} enablePan={true} />
        </Canvas>
      </div>
    </>
  )
}

export default App
