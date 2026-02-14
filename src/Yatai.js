import { useGLTF } from '@react-three/drei'

export function Yatai(props) {
  const { nodes, materials } = useGLTF('/yatai.glb')
  return (
    <group {...props} dispose={null}>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.mesh_0.geometry}
        material={nodes.mesh_0.material}
      />
    </group>
  )
}

useGLTF.preload('/yatai.glb')