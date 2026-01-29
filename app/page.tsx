'use client';

import { useState } from 'react';
import BootSequence from '@/components/BootSequence';
import Terminal from '@/components/Terminal';

export default function Home() {
  const [booted, setBooted] = useState(false);

  return (
    <main className="w-full h-full flex flex-col items-center justify-center">
      {!booted ? (
        <BootSequence onComplete={() => setBooted(true)} />
      ) : (
        <Terminal />
      )}
    </main>
  );
}
