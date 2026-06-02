import React, { useEffect, useRef } from 'react'
import { useGLTF, useAnimations } from '@react-three/drei'

export function Model(props) {
  const group = useRef()
  
  // මෙතනින් අලුත් robot.glb ෆයිල් එක ලෝඩ් කරගන්නවා
  const { scene, animations } = useGLTF('/robot.glb')
  const { actions } = useAnimations(animations, group)

  useEffect(() => {
    // මොඩල් එකේ animation එකක් තියෙනවා නම් ඒක play කරනවා
    const actionNames = Object.keys(actions);
    if (actionNames.length > 0) {
      actions[actionNames[0]].play();
    }
  }, [actions]);

  return (
    <group ref={group} {...props} dispose={null}>
      {/* මේ පේළියෙන් තමයි සම්පූර්ණ අලුත් මොඩල් එකම අඳින්නේ */}
      <primitive object={scene} />
    </group>
  )
}

// ඊළඟ පාර ලෝඩ් වෙද්දී ඉක්මනින් ලෝඩ් වෙන්න preload කරනවා
useGLTF.preload('/robot.glb')