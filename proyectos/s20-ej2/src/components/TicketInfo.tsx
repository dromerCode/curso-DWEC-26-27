import type { Ticket } from '../types/Ticket';
import PriceTag from './PriceTag';

type TicketInfoProps = {
  tickets: Ticket[];
};

export default function TicketInfo({ tickets }: TicketInfoProps) {
  return (
    <ul className="flex flex-col gap-2">
      {tickets.map((ticket) => (
        <li
          key={ticket.id}
          className="flex items-center justify-between rounded-xl border border-gray-200 p-4"
        >
          <div>
            <p className="font-semibold">{ticket.name}</p>
            <p className={ticket.left === 0 ? 'text-red-600' : 'text-gray-500'}>
              {ticket.left === 0 ? 'Agotadas' : `Quedan ${ticket.left}`}
            </p>
          </div>
          <PriceTag amount={ticket.price} />
        </li>
      ))}
    </ul>
  );
}
