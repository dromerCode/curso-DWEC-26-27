type EventHeaderProps = {
  title: string;
  date: string;
  place: string;
};

export default function EventHeader({ title, date, place }: EventHeaderProps) {
  return (
    <header className="rounded-xl bg-gray-900 p-6 text-white">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="text-gray-300">
        {date} · {place}
      </p>
    </header>
  );
}
