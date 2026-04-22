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
<p>🧑‍⚕️ Step 1: Explain the procedure to the child&apos;s mother or caretaker and provide privacy.</p>
<p>💧 Step 2: Perform hand washing and wear gloves.</p>
<p>🧸 Step 3: Place the infant in a supine (lying on the back) position.</p>
<p>🧽 Step 4: Disinfect the measuring tape using a cotton swab with alcohol.</p>
<p>📏 Step 5: Loop the tape over the head, anchoring it above the eyebrows and around the fullest part of the skull.</p>
<p>👁️ Step 6: Take the measurement accurately, keeping hands clear, then remove gloves and wash hands.</p>
<p>📝 Step 7: Record the measurement to the nearest 0.1 cm.</p>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
