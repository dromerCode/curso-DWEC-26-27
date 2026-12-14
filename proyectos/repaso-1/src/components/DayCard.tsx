import type { Day } from '../types/day';

type DayCardProps = {
  day: Day;
};

export function DayCard({ day }: DayCardProps) {
  return (
    <article className="rounded-xl bg-white p-4 text-center shadow-sm">
      <h3 className="font-bold">{day.name}</h3>
      <p className="text-lg">
        {day.max}° / {day.min}°
      </p>
      {day.rain ? (
        <p className="font-medium text-blue-600">Lluvia</p>
      ) : (
        <p className="font-medium text-amber-600">Sol</p>
      )}
    </article>
  );
}
