import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

export function FloatingStars() {
  const ref = useRef()

  const count = 100

  // Create 1000 points scattered in a sphere
  const sphere = useMemo(() => {
    const data = new Float32Array(count * 3) // 1000 points * 3 (x,y,z)
    for (let i = 0; i < count * 3; i++) {
      data[i] = (Math.random() - 0.5) * 5 // Scale factor of 15
    }
    return data
  }, [])

  useFrame((state) => {
    const time = state.clock.elapsedTime
    const positionsArray = ref.current.geometry.attributes.position.array

    for (let i = 0; i < count; i++) {
      const i3 = i * 3

      // Subtle vertical floating
      positionsArray[i3 + 1] += Math.sin(time * 0.5 + i) * 0.0005

      // Gentle horizontal drift
      positionsArray[i3 + 0] += Math.cos(time * 0.3 + i) * 0.0002
    }

    ref.current.geometry.attributes.position.needsUpdate = true

    // Optional slow global rotation
    ref.current.rotation.y += 0.0002
  })

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#ffffff"
          size={0.05}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending} // Makes them "glow" when overlapping
        />
      </Points>
    </group>
  )
}
