import { useGLTF } from '@react-three/drei'

export function Torii(props) {
  const { nodes, materials } = useGLTF('/torii gate 3d model.glb')
  return (
    <group {...props} dispose={null}>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes['tripo_node_5403ff09-9c52-4b4a-b9b0-3fc1948c1d84'].geometry}
        material={materials['tripo_mat_5403ff09-9c52-4b4a-b9b0-3fc1948c1d84']}
      />
    </group>
  )
}

useGLTF.preload('/torii gate 3d model.glb')