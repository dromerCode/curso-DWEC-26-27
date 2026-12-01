import EventHeader from './components/EventHeader';
import TicketInfo from './components/TicketInfo';
import type { Concert } from './types/Concert';
import type { Ticket } from './types/Ticket';

export default function App() {
  const concert: Concert = {
    title: 'Noche de jazz en el Albaicin',
    date: 'Sábado 12/12 · 21:30',
    place: 'Peña La Plateria',
  };

  const tickets: Ticket[] = [
    { id: 1, name: 'General', price: 15, left: 40 },
    { id: 2, name: 'Estudiante', price: 9.5, left: 12 },
    { id: 3, name: 'Primera Fila', price: 25, left: 0 },
  ];

  return (
    <main className="mx-auto flex max-w-md flex-col gap-4 p-6">
      <EventHeader title={concert.title} date={concert.date} place={concert.place} />
      <TicketInfo tickets={tickets} />
    </main>
  );
}
