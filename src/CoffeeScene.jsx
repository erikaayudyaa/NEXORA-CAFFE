
import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  Environment,
  ContactShadows,
  Float
} from '@react-three/drei'
import { MathUtils, Vector2, LatheGeometry } from 'three'

function CoffeeCup() {
  const group = useRef()
  const coffee = useRef()

  const cupProfile = useMemo(() => [
    new Vector2(0, -0.72),
    new Vector2(0.54, -0.72),
    new Vector2(0.61, -0.68),
    new Vector2(0.65, -0.54),
    new Vector2(0.75, 0.48),
    new Vector2(0.79, 0.72),
    new Vector2(0.77, 0.77),
    new Vector2(0.71, 0.75),
    new Vector2(0.68, 0.62),
    new Vector2(0.59, -0.46),
    new Vector2(0.55, -0.59),
    new Vector2(0, -0.59)
  ], [])
const cupGeometry = useMemo(
  () => new LatheGeometry(cupProfile, 96),
  [cupProfile]
)

  useFrame((state, delta) => {
    if (!group.current) return

    group.current.rotation.y += delta * 0.12

    group.current.rotation.x = MathUtils.damp(
      group.current.rotation.x,
      -state.pointer.y * 0.13,
      3,
      delta
    )

    group.current.rotation.z = MathUtils.damp(
      group.current.rotation.z,
      -state.pointer.x * 0.09,
      3,
      delta
    )

    if (coffee.current) {
      coffee.current.rotation.y += delta * 0.08
    }
  })

  return (
    <group ref={group} scale={0.9}>

      {/* CERAMIC CUP */}
      <mesh
        geometry={cupGeometry}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color="#eee6dc"
          roughness={0.19}
          metalness={0}
          clearcoat={0.9}
          clearcoatRoughness={0.12}
        />
      </mesh>

      {/* CUP HANDLE */}
      <mesh
        position={[0.83, 0.02, -0.015]}
        rotation={[0, 0, 0]}
        castShadow
      >
        <torusGeometry args={[0.3, 0.085, 32, 80]} />
        <meshPhysicalMaterial
          color="#eee6dc"
          roughness={0.2}
          clearcoat={0.8}
        />
      </mesh>

      {/* COFFEE SURFACE */}
      <mesh
        ref={coffee}
        position={[0, 0.635, 0]}
      >
        <cylinderGeometry args={[0.68, 0.68, 0.025, 96]} />
        <meshStandardMaterial
          color="#32170e"
          roughness={0.23}
        />
      </mesh>

      {/* CREMA RING */}
      <mesh position={[0, 0.65, 0]}>
        <torusGeometry args={[0.66, 0.018, 16, 96]} />
        <meshStandardMaterial
          color="#b77b45"
          roughness={0.3}
        />
      </mesh>

      {/* CERAMIC SAUCER */}
      <mesh
        position={[0, -0.86, 0]}
        castShadow
        receiveShadow
      >
        <cylinderGeometry args={[1.12, 1.2, 0.12, 96]} />
        <meshPhysicalMaterial
          color="#e9dfd3"
          roughness={0.22}
          clearcoat={0.8}
        />
      </mesh>

      {/* SAUCER DETAIL */}
      <mesh position={[0, -0.79, 0]}>
        <torusGeometry args={[0.78, 0.018, 12, 96]} />
        <meshStandardMaterial color="#c8b8a5" roughness={0.3} />
      </mesh>

    </group>
  )
}
export default function CoffeeScene() {
  return (
    <div className="coffee-scene">
      <Canvas
        camera={{ position: [0, 0.15, 5], fov: 35 }}
        dpr={[1, 1.5]}
        shadows
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.65} />

        <spotLight
          position={[3, 5, 4]}
          intensity={75}
          angle={0.45}
          penumbra={1}
          castShadow
        />

        <pointLight
          position={[-3, 1, -2]}
          color="#d49a65"
          intensity={18}
        />

        <Environment preset="studio" />

        <Float
          speed={1.2}
          rotationIntensity={0.08}
          floatIntensity={0.18}
        >
          <CoffeeCup />
        </Float>

        <ContactShadows
          position={[0, -1.05, 0]}
          opacity={0.4}
          scale={4}
          blur={2.5}
        />
      </Canvas>
    </div>
  )
}