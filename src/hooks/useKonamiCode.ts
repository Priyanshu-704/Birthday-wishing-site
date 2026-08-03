import { useEffect, useState } from 'react';

const KONAMI_SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a'
];

export function useKonamiCode(onSuccess: () => void) {
  const [keyIndex, setKeyIndex] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const requiredKey = KONAMI_SEQUENCE[keyIndex];
      if (e.key.toLowerCase() === requiredKey.toLowerCase()) {
        if (keyIndex === KONAMI_SEQUENCE.length - 1) {
          onSuccess();
          setKeyIndex(0);
        } else {
          setKeyIndex((prev) => prev + 1);
        }
      } else {
        setKeyIndex(0);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [keyIndex, onSuccess]);
}
