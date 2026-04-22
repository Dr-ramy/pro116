// components/3D/game1/types.ts
export type ProgressStage =
  | 'idle'
  | 'placing_head'
  | 'placing_foot'
  | 'marks_ready'
  | 'sprayed'          // ✅ مرحلة استخدام البخاخة
  | 'wiped'            // ✅ مرحلة المسح (لو هتستعمل القطن للمسح)
  | 'cotton_placed'    // ✅ مرحلة وضع القطن
  | 'ready_to_measure' // ✅ قبل القياس
  | 'measured';
