import React, { useState, useEffect, useRef } from 'react';
import { Form, Button } from 'react-bootstrap';

const TimerColumn: React.FC = () => {
  const [minutes, setMinutes] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    let intervalId: number;

    if (isRunning && timeLeft !== null && timeLeft > 0) {
      intervalId = setInterval(() => {
        setTimeLeft((prevTime) => {
          if (prevTime !== null && prevTime > 1) {
            return prevTime - 1;
          } else if (prevTime === 1) {
            setIsRunning(false);
            playBeep();
            return 0;
          }
          return prevTime;
        });
      }, 1000);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isRunning, timeLeft]);

  const playBeep = () => {
    const playBeepSound = (index: number) => {
      if (index >= 5) return;

      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }

      const context = audioContextRef.current;
      const oscillator = context.createOscillator();
      const gainNode = context.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(context.destination);

      oscillator.frequency.value = 800;
      oscillator.type = 'sine';

      gainNode.gain.setValueAtTime(0.3, context.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.3);

      oscillator.start(context.currentTime);
      oscillator.stop(context.currentTime + 0.3);

      setTimeout(() => playBeepSound(index + 1), 500);
    };

    playBeepSound(0);
  };

  const handleStart = () => {
    if (minutes > 0) {
      setTimeLeft(minutes * 60);
      setIsRunning(true);
    }
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="d-flex flex-column h-100">
      <div className="mb-2">
        <strong>Timer</strong>
      </div>
      {!isRunning && timeLeft === null ? (
        <div>
          <Form.Group className="mb-2">
            <Form.Control
              type="number"
              placeholder="Minutes"
              value={minutes || ''}
              onChange={(e) => setMinutes(parseInt(e.target.value) || 0)}
              min="0"
            />
          </Form.Group>
          <Button variant="primary" onClick={handleStart} disabled={minutes <= 0}>
            Start
          </Button>
        </div>
      ) : (
        <div className="text-center">
          <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem' }}>
            {timeLeft !== null ? formatTime(timeLeft) : '0:00'}
          </div>
          {timeLeft === 0 && <div className="text-success">Time's up!</div>}
          {isRunning && (
            <Button
              variant="danger"
              size="sm"
              onClick={() => {
                setIsRunning(false);
                setTimeLeft(null);
              }}
            >
              Reset
            </Button>
          )}
          {!isRunning && timeLeft !== null && timeLeft > 0 && (
            <Button
              variant="warning"
              size="sm"
              onClick={() => {
                setIsRunning(false);
                setTimeLeft(null);
              }}
            >
              Reset
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default TimerColumn;
