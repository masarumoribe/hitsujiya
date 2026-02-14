import * as THREE from 'three'
import { CameraControls, Environment, OrbitControls, Sparkles, Stars } from '@react-three/drei'
import { Restaurant } from './Restaurant'
import Floor from './Floor'
import { Perf } from 'r3f-perf'
import CameraControlsImpl from 'camera-controls'
import { useRef, useEffect } from 'react'
import { GlowingSign } from './GlowingSign'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { useThree } from '@react-three/fiber'
import { FloatingStars } from './FloatingStars'
import { Sheep } from './Sheep'
import { Vendo } from './VendingMachine'
import { Yatai } from './Yatai'
import { Torii } from './Torii'

export default function Experience(){
    const controls = useRef()

    // useEffect(() => {
    //     const c = controls.current

    //     // Initial camera target
    //     c.setLookAt(-1, 1.5, 5, 0, 0, 0, false)

    //     // Disable ALL zoom (mouse + trackpad)
    //     c.mouseButtons.wheel = CameraControlsImpl.ACTION.NONE
    //     c.touches.one = CameraControlsImpl.ACTION.NONE
    //     c.touches.two = CameraControlsImpl.ACTION.NONE
    //     c.touches.three = CameraControlsImpl.ACTION.NONE
    // }, [])

    return <>
        <Perf />

        <color args={ [ "#14122b" ] } attach="background" />
        <fog attach="fog" args={["#14122b", 1.5, 14]} />

        <EffectComposer>
            <Bloom
            intensity={1.2}
            luminanceThreshold={0.5}
            luminanceSmoothing={0.2}
            />
        </EffectComposer>

        <FloatingStars />

        <Stars
            radius={50}
            depth={20}
            count={1000}
            factor={4}
            fade
        />

        <ambientLight intensity={0.8}/>

        <directionalLight
            position={[5, 10, 5]}
            intensity={1.5}
            color="#fff5e1"
        />

        <directionalLight
            position={[5, 10, -5]}
            intensity={1.3}
            color="#fff5e1"
        />

        <CameraControls
            ref={controls}
            minDistance={2}
            maxDistance={6}
            maxPolarAngle={Math.PI / 2.2}
        />

        <Restaurant controls={controls}/>

        <Yatai position={[-1.3, -0.3, 0]} scale={0.4} rotation={[0, Math.PI * 1.5, 0]}/>

        <Vendo position={[1.15, -0.33, 0.1]} scale={0.32} rotation={[0, Math.PI * 0.5, 0]}/>

        <Torii position={[0.05, -0.3, -1.1]} scale={1} rotation={[0, Math.PI * 0.5, 0]}/>

        <Sheep position={[0.5, -0.5, 1.3]} scale={0.15} rotation={[0, Math.PI * 1.95, 0]}/>

        <Sheep position={[-0.68, -0.47, 1.4]} scale={0.2} rotation={[0, Math.PI * 0.17, 0]}/>
        <Sheep position={[-0.45, -0.55, 1.1]} scale={0.12} />

        <GlowingSign position={[0, 1, 0.8]}/>
        <GlowingSign position={[-0.8, 0.7, 0.4]} color="#88ccff" />
        <GlowingSign position={[0.9, 0.4, 0.5]} color="#ff88aa" />

        <Floor />

    </>
}