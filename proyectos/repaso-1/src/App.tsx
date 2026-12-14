import { CityHeader } from './components/CityHeader';
import { DayList } from './components/DayList';
import { Summary } from './components/Summary';
import { days } from './data/days';

export default function App() {
  // Cálculos ANTES del return: los hijos solo pintan
  const max = Math.max(...days.map((day) => day.max));
  const min = Math.min(...days.map((day) => day.min));
  const rainyDays = days.filter((day) => day.rain).length;

  return (
    <div className="min-h-screen bg-slate-50">
      <CityHeader city="Granada" week="30/11" />
      <Summary max={max} min={min} rainyDays={rainyDays} />
      <DayList days={days} />
    </div>
  );
}
