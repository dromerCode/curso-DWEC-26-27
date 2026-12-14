import type { Day } from '../types/day';
import { DayCard } from './DayCard';

type DayListProps = {
  days: Day[];
};

export function DayList({ days }: DayListProps) {
  return (
    <section className="grid grid-cols-5 gap-4 px-6">
      {days.map((day) => (
        <DayCard key={day.id} day={day} />
      ))}
    </section>
  );
}
