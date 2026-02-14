import { MeshReflectorMaterial } from "@react-three/drei";
import { useControls } from "leva";
import { metalness, roughness } from "three/tsl";

export default function Floor() {

    // const { color, metalness, roughness } = useControls({
    //     color: "#ff0000",
    //     metalness: { value: 0.5, min: 0, max: 1, step: 0.01 },
    //     roughness: { value: 0.5, min: 0, max: 1, step: 0.01 }
    // })

    return (
        <mesh rotation-x={-Math.PI / 2} receiveShadow position={[0, -0.66, 0]}>
            <circleGeometry args={[10, 64]} />
            <MeshReflectorMaterial
                resolution={1024}
                blur={[400, 250]}        // dreamy reflection
                mixBlur={1}
                mixStrength={10}         // reflection strength
                roughness={roughness}         // soft, not mirror-like
                depthScale={0.35}
                minDepthThreshold={0.7}
                maxDepthThreshold={1}
                color="#efc8f8"          // pastel lavender base
                metalness={0.4}
                mirror={0.4}
            />
        </mesh>
    );
}