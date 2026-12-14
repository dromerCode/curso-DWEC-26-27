type CityHeaderProps = {
  city: string;
  week: string;
};

export function CityHeader({ city, week }: CityHeaderProps) {
  return (
    <header className="bg-sky-700 px-6 py-6 text-white">
      <h1 className="text-2xl font-bold">
        {city} - semana del {week}
      </h1>
    </header>
  );
}
