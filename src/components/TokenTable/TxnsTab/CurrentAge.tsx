// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { useCurrentDate } from '@/lib/environment/date';
import { formatAge } from '@/lib/format/date';

type CurrentAgeProps = {
  date: Date;
};

export const CurrentAge: React.FC<CurrentAgeProps> = (props) => {
  // Use date from context to avoid multiple timers
  const now = useCurrentDate();
  const formatted = formatAge(props.date, now);
  return <>{formatted}</>;
};
