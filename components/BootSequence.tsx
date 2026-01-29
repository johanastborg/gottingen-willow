'use client';

import React, { useState, useEffect } from 'react';

const BOOT_LOGS = [
    "BIOS Date 01/29/26 14:22:55 Ver: 1.0.42",
    "CPU: Google TPU Ironwood Pod v4 (256 Cores)",
    "Memory Test: 1048576K OK",
    "Detecting Primary Master ... Ironwood NVMe 40TB",
    "Detecting Primary Slave ... Willow Neural Cache",
    "Loading Kernel ...",
    "............",
    "Kernel loaded.",
    "Mounting root file system ... OK",
    "Initializing Network Layer ...",
    "  - Interface eth0 ... UP 100Gbps",
    "  - Interface tun0 ... UP (Secure Tunnel)",
    "Starting System Services:",
    "  [OK] Power Management",
    "  [OK] Thermal Control (Liquid Cooling Active)",
    "  [OK] Willow Digital Twin Runtime",
    "Loading User Profile ... guest",
    "System Ready.",
];

export default function BootSequence({ onComplete }: { onComplete: () => void }) {
    const [logs, setLogs] = useState<string[]>([]);

    useEffect(() => {
        let delay = 0;
        let timeouts: NodeJS.Timeout[] = [];

        BOOT_LOGS.forEach((log, index) => {
            // Variable delay for realism
            const lineDelay = Math.random() * 300 + 100;
            delay += lineDelay;

            // Specialized delays for "Loading"
            if (log.includes("...")) delay += 500;

            const timeout = setTimeout(() => {
                setLogs((prev) => [...prev, log]);
                if (index === BOOT_LOGS.length - 1) {
                    setTimeout(onComplete, 800);
                }
            }, delay);
            timeouts.push(timeout);
        });

        return () => timeouts.forEach(clearTimeout);
    }, [onComplete]);

    return (
        <div className="w-full h-full font-scanline text-xl sm:text-2xl p-6 flex flex-col justify-start items-start">
            {logs.map((log, i) => (
                <div key={i} className="mb-1 text-glow">
                    {log}
                </div>
            ))}
            <div className="mt-2 animate-pulse">_</div>
        </div>
    );
}
