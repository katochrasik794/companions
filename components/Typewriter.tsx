
import React, { useState, useEffect } from 'react';

interface TypewriterProps {
  text: string;
  className?: string;
  speed?: number;
  delayBeforeRestart?: number;
}

const Typewriter: React.FC<TypewriterProps> = ({ text, className, speed = 100, delayBeforeRestart = 2000 }) => {
  const [displayText, setDisplayText] = useState('');
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const handleTyping = () => {
      if (!isDeleting) {
        if (index < text.length) {
          setDisplayText((prev) => prev + text[index]);
          setIndex((prev) => prev + 1);
        } else {
          // Finished typing, wait before deleting
          setTimeout(() => setIsDeleting(true), delayBeforeRestart);
        }
      } else {
        if (index > 0) {
          setDisplayText((prev) => prev.slice(0, -1));
          setIndex((prev) => prev - 1);
        } else {
          // Finished deleting, start typing again
          setIsDeleting(false);
        }
      }
    };

    const timeoutSpeed = isDeleting ? speed / 2 : speed;
    const timeout = setTimeout(handleTyping, timeoutSpeed);

    return () => clearTimeout(timeout);
  }, [index, text, isDeleting, speed, delayBeforeRestart]);

  return (
    <span className={className}>
      {displayText}
      <span className="animate-pulse border-r-2 border-purple-600 ml-1">&nbsp;</span>
    </span>
  );
};

export default Typewriter;
