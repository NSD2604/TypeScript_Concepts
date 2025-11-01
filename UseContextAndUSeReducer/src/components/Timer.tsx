import Container from './UI/Container.tsx';
import { Timer as tmr, useTimerContext } from '../store/timer-context.tsx';
import { useEffect, useRef, useState } from 'react';

export default function Timer({ name, duration }: tmr) {
  const interval = useRef<number | null>(null)
  const [remainingTime, setRemainingTime] = useState(duration * 1000);
  const { isRunning } = useTimerContext();
  if (remainingTime <= 0 && interval.current) {
    clearInterval(interval.current)
  }
  useEffect(() => {
    let timer: number;
    if (isRunning) {
      timer = setInterval(function () {
        setRemainingTime(prevTime => prevTime - 50)
      }, 50)
      interval.current = timer;
    }
    else if (interval.current) {
      clearInterval(interval.current)
    }
    return () => clearInterval(timer)
  }, [isRunning])
  const formatedRemaing = (remainingTime / 1000).toFixed(2)
  return (
    <Container as="article">
      <h2>{name}</h2>
      <p><progress max={duration * 1000} value={remainingTime} /></p>
      <p>{formatedRemaing}</p>
    </Container>
  );
}
