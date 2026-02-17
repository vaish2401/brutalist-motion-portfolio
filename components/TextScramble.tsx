import React, { useState, useEffect } from 'react';

interface TextScrambleProps {
  text: string;
  delay?: number;
  trigger?: boolean; // Added to sync with Preloader
}

const TextScramble: React.FC<TextScrambleProps> = ({ text, delay = 0, trigger = true }) => {
  const [displayText, setDisplayText] = useState('');
  const chars = '!<>-_\\/[]{}—=+*^?#________';

  useEffect(() => {
    // Only start if trigger is true (Preloader is gone)
    if (!trigger) return;

    let iteration = 0;
    let interval: any = null;
    
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        setDisplayText(
          text
            .split('')
            .map((char, index) => {
              if (index < iteration) {
                return text[index];
              }
              // Keep spaces as spaces during the scramble for better readability
              if (text[index] === ' ') return ' ';
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('')
        );

        if (iteration >= text.length) {
          clearInterval(interval);
        }

        iteration += 1 / 3;
      }, 30);
    }, delay);

    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [text, delay, trigger]);

  // Use non-breaking spaces to preserve layout width before animation starts
  return (
    <span className="font-mono min-w-fit">
      {displayText || text.replace(/./g, '\u00A0')}
    </span>
  );
};

export default TextScramble;