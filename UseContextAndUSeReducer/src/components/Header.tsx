
import Button from './UI/Button.tsx';
import { useTimerContext } from '../store/timer-context.tsx';


export default function Header() {
  const timerCtx = useTimerContext()
  { console.log(timerCtx.isRunning) }
  return (
    <header>
      <h1>ReactTimer</h1>


      <Button onClick={timerCtx.isRunning ? timerCtx.stopTimer : timerCtx.startTimer}>{timerCtx.isRunning ? 'Stop Timer' : 'Start Timer'}</Button>
    </header>
  );
}
