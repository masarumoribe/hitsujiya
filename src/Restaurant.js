import * as THREE from 'three'
import React, { useRef } from 'react'
import { useGLTF } from '@react-three/drei'

export function Restaurant({ controls, ...props }) {
  const { nodes, materials } = useGLTF('/hitsujiya.glb')

  const handleClick = async (e) => {
    e.stopPropagation()

    const mesh = e.object

    const box = new THREE.Box3().setFromObject(mesh)
    const center = box.getCenter(new THREE.Vector3())
    const size = box.getSize(new THREE.Vector3())

    const maxDim = Math.max(size.x, size.y, size.z)

    const distance = THREE.MathUtils.clamp(maxDim * 1.4, 0.6, 3)

    const direction = new THREE.Vector3(0, 0.4, 1).normalize()

    const cameraPos = center.clone().add(direction.multiplyScalar(distance))

    // controls.current.minDistance = distance * 0.6
    // controls.current.maxDistance = 10

    await controls.current.setLookAt(
      cameraPos.x, cameraPos.y, cameraPos.z,
      center.x, center.y, center.z,
      true
    )

    controls.current.enabled = false
  }

  return (
    <group {...props} dispose={null}>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.building.geometry}
        material={materials.Material_0}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.signboard.geometry}
        material={materials.Logo}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.menu.geometry}
        material={materials.Material_0}
        onClick={handleClick}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.door.geometry}
        material={materials.Material_0}
      />
    </group>
  )
}

useGLTF.preload('/hitsujiya2.glb')