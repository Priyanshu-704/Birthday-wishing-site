import { useEffect, useState, useRef } from 'react';
import { useStore } from '../store/useStore';
import { audioSynthesizer } from '../utils/audioSynthesizer';
import confetti from 'canvas-confetti';

export function useMicBlow() {
  const { isCandleLit, setCandleLit, setDarkRoom, setShowFireworks, setIsBlowing, setFairyMessage } = useStore();
  const [hasMicPermission, setHasMicPermission] = useState<boolean | null>(null);
  const [micVolume, setMicVolume] = useState<number>(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animFrameRef = useRef<number | null>(null);

  const triggerCandleExtinguish = () => {
    if (!isCandleLit) return;
    setIsBlowing(true);
    audioSynthesizer.playCandleBlowOut();

    setTimeout(() => {
      setCandleLit(false);
      setIsBlowing(false);
      setDarkRoom(true);
      setFairyMessage("Candles are out! Fairy lights glowing, fireworks starting! 🎆");
      audioSynthesizer.playBirthdaySongMelody();

      setTimeout(() => {
        setShowFireworks(true);
        audioSynthesizer.playFireworks();
        audioSynthesizer.playApplause();

        // Confetti burst
        confetti({
          particleCount: 150,
          spread: 100,
          origin: { y: 0.6 }
        });
      }, 800);
    }, 1200);
  };

  const startMicListening = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      streamRef.current = stream;
      setHasMicPermission(true);

      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const audioCtx = new AudioContextClass();
      audioCtxRef.current = audioCtx;

      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      analyserRef.current = analyser;
      source.connect(analyser);

      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      const checkVolume = () => {
        if (!analyserRef.current) return;
        analyserRef.current.getByteFrequencyData(dataArray);

        let sum = 0;
        for (let i = 0; i < bufferLength; i++) {
          sum += dataArray[i];
        }
        const average = sum / bufferLength;
        const normalizedVol = Math.min(100, Math.round((average / 128) * 100));
        setMicVolume(normalizedVol);

        // High low-frequency energy corresponds to wind/blow into microphone
        if (normalizedVol > 45 && isCandleLit) {
          triggerCandleExtinguish();
          stopMicListening();
          return;
        }

        animFrameRef.current = requestAnimationFrame(checkVolume);
      };

      checkVolume();
    } catch (err) {
      console.warn('Microphone access denied or not available:', err);
      setHasMicPermission(false);
    }
  };

  const stopMicListening = () => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      stopMicListening();
    };
  }, []);

  return {
    hasMicPermission,
    micVolume,
    startMicListening,
    triggerCandleExtinguish
  };
}
