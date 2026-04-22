'use client';

import React, { useState, useCallback, useEffect } from 'react';
import * as THREE from 'three';
import { Html, Text } from '@react-three/drei';
import { ProgressStage } from '@/components/3D/game/types';
import { CameraControllerRef } from '@/components/3D/player/CameraController';

interface PlayerOneManager3DProps {
  heldTool?: string | null;
  onStageChange?: (stage: ProgressStage) => void;
  onMeasure: (value: number) => void;
  onExposeHeightClick?: (fn: () => void) => void;
  objectsMap?: Record<string, THREE.Object3D>;
  onGlovesDone?: () => void;
  onHeightDone?: () => void;
  cameraControllerRef?: React.RefObject<CameraControllerRef | null>;
  setHeldObjectId?: (id: string | null) => void;
}

export default function PlayerOneManager3D({
  onExposeHeightClick,
  objectsMap = {},
}: PlayerOneManager3DProps) {
  // 🟢 Label عام لكل خطوة
  const [stepLabel, setStepLabel] = useState<{ position: THREE.Vector3; text: string } | null>(null);

  // 🧩 دالة مساعدة لعرض Label مؤقت
  const showStepLabel = useCallback((position: THREE.Vector3, text: string) => {
    setStepLabel({ position, text });
    setTimeout(() => setStepLabel(null), 3000);
  }, []);

  // 📏 إعدادات أداة قياس الطول
  const [showHeightMenu, setShowHeightMenu] = useState(false);
  const [heightLabel, setHeightLabel] = useState<{ position: [number, number, number]; text: string }>({
    position: [10.1, 0.4, -7.2],
    text: '',
  });

  // ⚙️ دالة الضغط على مجسم الطول
  const handleHeightClick = useCallback(() => {
    const babyObj = objectsMap['child'];
    const heightObj = objectsMap['height'];
    if (!babyObj || !heightObj) return;

    // ✅ 1. نتحقق من حالة الأنيميشن الحالية لمجسم height
    const currentAnimation = heightObj.userData?.currentAnimation?.toLowerCase?.() || 'off';
    console.log('🎬 Height current animation:', currentAnimation);

    if (currentAnimation !== 'on') {
      showStepLabel(
        heightObj.position.clone().add(new THREE.Vector3(0, 2, 0)),
        '⚠️ فعّل أداة الطول أولاً!'
      );
      return;
    }

    // ✅ 2. نتحقق من مكان الطفل
    const targetPos = new THREE.Vector3(21, 1.2, 5.2);
    const currentPos = babyObj.position.clone();
    const isBabyInPosition = currentPos.distanceTo(targetPos) < 0.3;

    console.log('👶 Current baby position:', currentPos);
    console.log('🎯 Target position:', targetPos);
    console.log('✅ Is in position?', isBabyInPosition);

    if (!isBabyInPosition) {
      showStepLabel(
        babyObj.position.clone().add(new THREE.Vector3(0, 2, 0)),
        '👶 ضع الطفل أمام أداة الطول أولاً!'
      );
      return;
    }

    // ✅ 3. لو كل الشروط صح → أظهر أو أخفي القائمة
    setShowHeightMenu((prev) => !prev);
  }, [objectsMap, showStepLabel]);

  // ✅ نعرض الدالة للأب
  useEffect(() => {
    onExposeHeightClick?.(handleHeightClick);
  }, [handleHeightClick, onExposeHeightClick]);

  // 🎯 عند فتح القائمة لأول مرة، يولّد الطول العشوائي
  useEffect(() => {
    if (showHeightMenu) {
      const babyHeight = 92 + Math.random() * 8; // من 92 إلى 100 سم
      setHeightLabel({
        position: [10.1, 0.4, -7.2],
        text: `${babyHeight.toFixed(1)} cm`,
      });
    }
  }, [showHeightMenu]);

  return (
    <>
      {/* 🏷️ لابل عام لكل خطوة */}
      {stepLabel && (
        <Html position={stepLabel.position} center>
          <div className="bg-black/80 text-white px-3 py-2 rounded text-base font-semibold shadow-lg">
            {stepLabel.text}
          </div>
        </Html>
      )}

      {/* 🔢 نص الطول */}
      {heightLabel && (
        <group position={heightLabel.position} rotation={[-Math.PI / 2, 0, 0]}>
          <Text fontSize={0.3} color="red" anchorX="center" anchorY="middle">
            {heightLabel.text}
          </Text>
        </group>
      )}

      {/* ⚙️ قائمة التحكم في أداة الطول */}
      {showHeightMenu && objectsMap['height'] && (
        <Html
          position={objectsMap['height'].position.clone().add(new THREE.Vector3(28, 6.5, -6))}
          center
        >
          <div className="bg-gray-800 text-white p-3 rounded-lg shadow-lg space-y-2 w-40 text-center">
            <div className="bg-gray-700 text-yellow-300 p-2 rounded font-semibold text-lg">
              Height: {heightLabel.text || '0.0 cm'}
            </div>

            {/* 🔴 زر الإيقاف */}
            <button
              className="w-full bg-red-600 hover:bg-red-700 py-1 rounded mt-2"
              onClick={() => {
                setHeightLabel({
                  position: [10.1, 0.4, -7.2],
                  text: '',
                });
                setShowHeightMenu(false);
              }}
            >
              OFF
            </button>
          </div>
        </Html>
      )}
    </>
  );
}
