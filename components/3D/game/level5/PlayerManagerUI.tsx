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
<p>🧑 Step 1: Explain the procedure to the child&apos;s mother or caretaker and provide privacy.</p>
<p>💧 Step 2: Perform hand washing and wear gloves.</p>
<p>🧸 Step 3: Position the infant on the measuring board (with a fixed headboard and movable footboard), keeping the body flat and midline centered.</p>
<p>🤱 Step 4: Ask the mother to calm the baby and cover the board with a thin cloth or soft paper for comfort.</p>
<p>📏 Step 5: Place the tape measure from the back of the head, run it along the spine, and press gently against the heel side.</p>
<p>🧤 Step 6: Remove gloves and wash hands after completing the measurement.</p>
<p>📝 Step 7: Document all findings in the chart.</p>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
