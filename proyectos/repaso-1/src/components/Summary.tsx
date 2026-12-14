type SummaryProps = {
  max: number;
  min: number;
  rainyDays: number;
};

export function Summary({ max, min, rainyDays }: SummaryProps) {
  return (
    <section className="grid grid-cols-3 gap-4 p-6">
      <div className="rounded-xl bg-white p-4 shadow-sm">
        <p className="text-sm text-slate-500">Máxima</p>
        <p className="text-2xl font-bold">{max} °C</p>
      </div>
      <div className="rounded-xl bg-white p-4 shadow-sm">
        <p className="text-sm text-slate-500">Mínima</p>
        <p className="text-2xl font-bold">{min} °C</p>
      </div>
      <div className="rounded-xl bg-white p-4 shadow-sm">
        <p className="text-sm text-slate-500">Días de lluvia</p>
        <p className="text-2xl font-bold">{rainyDays}</p>
      </div>
    </section>
  );
}
