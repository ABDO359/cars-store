import { useEffect, useRef, useState } from 'react';

// A simple hook to manage ambient and interaction sounds
export function useSoundDesign() {
    const [isAudioEnabled, setIsAudioEnabled] = useState(false);
    const ambientContextRef = useRef<AudioContext | null>(null);
    const oscillatorRef = useRef<OscillatorNode | null>(null);
    const gainNodeRef = useRef<GainNode | null>(null);

    // Initialize Web Audio API
    const initAudio = () => {
        if (ambientContextRef.current) return;

        // Create audio context
        const AudioContext = window.AudioContext || (window as unknown as { webkitAudioContext: typeof window.AudioContext }).webkitAudioContext;
        const ctx = new AudioContext();
        ambientContextRef.current = ctx;

        // Create a low, mechanical/cinematic hum
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine'; // Deep sub-bass
        osc.frequency.setValueAtTime(40, ctx.currentTime); // 40Hz sub

        // Subtle LFO for engine-like pulsing
        const lfo = ctx.createOscillator();
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(0.5, ctx.currentTime);
        const lfoGain = ctx.createGain();
        lfoGain.gain.setValueAtTime(5, ctx.currentTime);
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        lfo.start();

        // Set initial volume
        gain.gain.setValueAtTime(0, ctx.currentTime);

        // Lowpass filter to muffle it
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(200, ctx.currentTime);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start();

        oscillatorRef.current = osc;
        gainNodeRef.current = gain;
    };

    const toggleAudio = () => {
        if (!ambientContextRef.current) {
            initAudio();
        }

        const ctx = ambientContextRef.current;
        const gain = gainNodeRef.current;

        if (ctx && gain) {
            if (ctx.state === 'suspended') {
                ctx.resume();
            }

            if (!isAudioEnabled) {
                // Fade in
                gain.gain.setTargetAtTime(0.15, ctx.currentTime, 2); // 0.15 volume, 2s fade
                setIsAudioEnabled(true);
            } else {
                // Fade out
                gain.gain.setTargetAtTime(0, ctx.currentTime, 0.5);
                setIsAudioEnabled(false);
            }
        }
    };

    // Play a high-tech UI notification blip
    const playHoverSound = () => {
        if (!isAudioEnabled || !ambientContextRef.current) return;

        const ctx = ambientContextRef.current;
        const t = ctx.currentTime;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        // Short, high-pitched mechanical chirp
        osc.frequency.setValueAtTime(2000, t);
        osc.frequency.exponentialRampToValueAtTime(100, t + 0.1);

        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.05, t + 0.01); // Quick attack
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.1); // Quick decay

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(t);
        osc.stop(t + 0.1);
    };

    // Play a deeper, resonant click
    const playClickSound = () => {
        if (!isAudioEnabled || !ambientContextRef.current) return;

        const ctx = ambientContextRef.current;
        const t = ctx.currentTime;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'square';
        osc.frequency.setValueAtTime(150, t);
        osc.frequency.exponentialRampToValueAtTime(40, t + 0.15);

        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.2, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1000, t);
        filter.frequency.exponentialRampToValueAtTime(100, t + 0.2);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start(t);
        osc.stop(t + 0.2);
    };

    // Cleanup
    useEffect(() => {
        return () => {
            if (ambientContextRef.current) {
                ambientContextRef.current.close();
            }
        };
    }, []);

    return { isAudioEnabled, toggleAudio, playHoverSound, playClickSound };
}
