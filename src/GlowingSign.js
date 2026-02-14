import { useEffect, useRef } from "react"
import { Float, Text } from '@react-three/drei'
import { useFrame, useThree } from "@react-three/fiber"
import * as THREE from 'three'


export function GlowingSign({
    position,
    color = '#ff9900',
    onClick,
    label = 'Sakura Lumiere',
}) {
    const sign = useRef()
    const { camera } = useThree()

    // useEffect(() => {
    //     sign.current.traverse((child) => {
    //         child.layers.set(1)
    //     })
    // }, [])

    useFrame((state) => {
        sign.current.lookAt(camera.position)

        const t = state.clock.elapsedTime
        const pulse = 1 + Math.sin(t * 4) * 0.01
        sign.current.scale.setScalar(pulse)
    })

    return (
        <Float>
            <group ref={sign} position={position} scale={5}>

                {/* Neon ring */}
                <mesh position={[0, 0, -0.002]}>
                    <torusGeometry args={[0.13, 0.01, 16, 64]} />
                    <meshStandardMaterial
                        emissive={color}
                        emissiveIntensity={1.2}
                    />
                </mesh>

                {/* Sign plate */}
                {/* <mesh
                    rotation-x={Math.PI / 2}
                    onClick={(e) => {
                        e.stopPropagation()
                        onClick()
                    }}
                >
                    <cylinderGeometry args={[0.12, 0.12, 0.02, 32]} />
                    <meshStandardMaterial
                        color="#111"
                        emissive={color}
                        emissiveIntensity={1.5}
                        toneMapped={false}
                    />
                </mesh> */}

                {/* Text on sign */}
                <Text
                    position={[0, 0, 0.03]}
                    // color={color}
                    fontSize={0.075}
                    anchorX="center"
                    anchorY="middle"
                >
                    {label}
                </Text>
            </group>
        </Float>
    )
}