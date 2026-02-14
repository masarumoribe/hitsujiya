import { useGLTF } from '@react-three/drei'

export function Vendo(props) {
  const { nodes, materials } = useGLTF('/vendo.glb')
  return (
    <group {...props} dispose={null}>
      <mesh
        castShadow
        geometry={nodes.mesh_0.geometry}
        material={nodes.mesh_0.material}
      />
    </group>
  )
}

useGLTF.preload('/vendo.glb')