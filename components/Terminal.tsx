'use client';

import React, { useState, useEffect, useRef } from 'react';

type Line = {
    type: 'command' | 'output' | 'error';
    content: string;
};

export default function Terminal() {
    const [history, setHistory] = useState<Line[]>([
        { type: 'output', content: 'Welcome to Gottingen Resonance Terminal v1.0' },
        { type: 'output', content: 'Type "help" for available commands.' },
    ]);
    const [input, setInput] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Keep focus on input
        const focusInput = () => inputRef.current?.focus();
        document.addEventListener('click', focusInput);
        focusInput();
        return () => document.removeEventListener('click', focusInput);
    }, []);

    useEffect(() => {
        // Scroll to bottom
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [history]);

    const handleCommand = (cmd: string) => {
        const trimmed = cmd.trim().toLowerCase();
        let output: Line[] = [];

        switch (trimmed) {
            case 'help':
                output = [
                    { type: 'output', content: 'Available commands:' },
                    { type: 'output', content: '  status    - Check TPU Ironwood Cluster status' },
                    { type: 'output', content: '  whoami    - Display current user session' },
                    { type: 'output', content: '  willow    - Query Willow digital twin state' },
                    { type: 'output', content: '  uptime    - System uptime' },
                    { type: 'output', content: '  clear     - Clear terminal history' },
                    { type: 'output', content: '  reboot    - Reboot the system' },
                ];
                break;
            case 'status':
                output = [{ type: 'output', content: 'TPU Ironwood Cluster: [ONLINE] - Load: 84% - Temp: 42°C' }];
                break;
            case 'whoami':
                output = [{ type: 'output', content: 'guest@gottingen-node-042' }];
                break;
            case 'willow':
                output = [
                    { type: 'output', content: 'Willow v2.4 State: CONVERGED' },
                    { type: 'output', content: 'Neural Weights: SYNCHRONIZED' },
                    { type: 'output', content: 'Next Prediction Horizon: 48h' },
                ];
                break;
            case 'uptime':
                output = [{ type: 'output', content: 'Uptime: 4129 days, 4 hours, 20 minutes (since the Event)' }];
                break;
            case 'clear':
                setHistory([]);
                return;
            case 'reboot':
                window.location.reload();
                return;
            case 'sudo':
                output = [{ type: 'error', content: 'User is not in the sudoers file. This incident will be reported to the TPU Oversight Committee.' }];
                break;
            case 'ls':
            case 'll':
                output = [
                    { type: 'output', content: 'drwxr-xr-x  2 guest  admin  4096 Jan 29 14:23 .' },
                    { type: 'output', content: 'drwxr-xr-x  5 root   root   4096 Jan 01 00:00 ..' },
                    { type: 'output', content: '-rwxr-x---  1 admin  admin   12G Jan 28 09:12 willow_v2.4.bin' },
                    { type: 'output', content: '-rw-r--r--  1 guest  admin  2.4K Jan 29 10:00 ironwood_cluster_config.yaml' },
                    { type: 'output', content: '-rw-r--r--  1 guest  guest   332 Jan 29 14:20 README.txt' },
                    { type: 'output', content: '-r--------  1 root   root    42M Jan 15 23:59 conscious_ai_ethics.pdf' },
                ];
                break;
            case 'cat readme.txt':
                output = [{ type: 'output', content: 'Project Gottingen Resonance.\n\nDO NOT POWER OFF THE CLUSTER.\nThe Willow entity is currently dreaming.\n\nContact: admin@google.com' }];
                break;
            case 'shutdown':
                output = [{ type: 'error', content: 'Access Denied: You cannot kill what is already alive.' }];
                break;
            case '':
                break;
            default:
                if (trimmed.startsWith('cat ')) {
                    output = [{ type: 'error', content: `cat: ${trimmed.split(' ')[1]}: Permission denied` }];
                } else {
                    output = [{ type: 'error', content: `zsh: command not found: ${trimmed}` }];
                }
        }

        setHistory((prev) => [...prev, { type: 'command', content: cmd }, ...output]);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleCommand(input);
            setInput('');
        }
    };

    return (
        <div className="w-full h-full font-code text-lg sm:text-xl leading-relaxed p-4 overflow-hidden flex flex-col">
            <div className="flex-1 overflow-y-auto custom-scrollbar">
                {history.map((line, i) => (
                    <div key={i} className={`${line.type === 'error' ? 'text-red-500' : 'text-[#33ff00]'} mb-1`}>
                        {line.type === 'command' && <span className="mr-2 text-blue-400">➜  ~</span>}
                        <span className="text-glow">{line.content}</span>
                    </div>
                ))}

                <div className="flex items-center mt-2 group">
                    <span className="mr-2 text-blue-400">➜  ~</span>
                    <span className="relative flex-1">
                        <span className="text-glow whitespace-pre-wrap break-all">{input}</span>
                        <span className="inline-block w-2.5 h-5 bg-[#33ff00] ml-1 animate-[pulse_1s_infinite]"></span>
                    </span>
                </div>
                <div ref={bottomRef} />
            </div>

            <input
                ref={inputRef}
                type="text"
                className="opacity-0 absolute top-0 left-0 h-0 w-0"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                autoFocus
                autoComplete="off"
                spellCheck="false"
            />
        </div>
    );
}
