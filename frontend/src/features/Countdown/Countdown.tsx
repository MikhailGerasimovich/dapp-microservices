import { useCountdown } from '@/shared';
import { CountdownPart } from './components';

interface CountdownProps {
  endDate: Date;
}
export function Countdown({ endDate }: CountdownProps) {
  const { days, hours, minutes } = useCountdown(endDate);
  return (
    <div className="flex gap-4">
      <CountdownPart value={days} label="Days" />
      <CountdownPart value={hours} label="Hours" />
      <CountdownPart value={minutes} label="Minutes" />
    </div>
  );
}
