'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { FaHome, FaUndo, FaEye, FaEyeSlash } from 'react-icons/fa';

interface PlayerOneManagerUIProps {
  resetGame: () => void;
}

export default function PlayerOneManagerUI({ resetGame }: PlayerOneManagerUIProps) {
  const router = useRouter();
  const [visible, setVisible] = useState(true);

  return (
    <div className="fixed top-4 left-4 z-[9999] w-72">
      <Card className="bg-black/70 text-white border border-gray-600">
        <CardHeader className="flex flex-row justify-between items-center gap-2">
          {/* Home */}
          <Button
            size="sm"
            variant="destructive"
            onClick={() => router.push('/content')}
          >
            <FaHome className="mr-1" /> Home
          </Button>

          {/* Reset */}
          <Button
            size="sm"
            variant="default" // أو أي ستايل بتحبه
            onClick={() => {
              resetGame();
              window.location.reload(); // عمل إعادة تحميل كاملة
            }}
          >
            <FaUndo className="mr-1" /> Reset
          </Button>


          {/* Toggle Visibility */}
          <Button
            size="sm"
            variant="default"
            onClick={() => setVisible((prev) => !prev)}
          >
            {visible ? <FaEyeSlash className="mr-1" /> : <FaEye className="mr-1" />}
            {visible ? 'Hide' : 'Show'}
          </Button>
        </CardHeader>

        {/* القائمة بتختفي وتظهر */}
        {visible && (
          <CardContent className="space-y-3">
            <CardTitle className="text-lg">Instructions</CardTitle>
            <div className="text-sm space-y-1">
🧍 Step 1: Explain the procedure to the child&apos;s mother or caretaker and provide privacy.
<br/>- 🧼 Step 2: Perform hand washing and wear gloves.
<br/>- 👕 Step 3: Remove the child&apos;s shoes, clothing, and diaper.
<br/>- ⚖️ Step 4: Place the scale on a flat surface and clean the weighing tray with an alcohol swab.
<br/>- 🔄 Step 5: Zero the scale before weighing.
<br/>- 👶 Step 6: Carefully place the infant supine in the center of the tray, ensuring they are not touching anything else.
<br/>- 📏 Step 7: Read and record the measurement.
<br/>- 🧤 Step 8: Remove gloves and perform hand washing again.            
</div>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
