import { useState } from 'react';

type ContadorProps = {
  room: string;
  capacity: number;
};

function Contador({ room, capacity }: ContadorProps) {
  const [people, setPeople] = useState(0);
  const isFull = people >= capacity;
  const isEmpty = people === 0;
  const free = capacity - people;

  return (
    <section className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-300">
      <h2 className="text-xl font-bold text-slate-900">{room}</h2>
      <p className="mt-3 text-4xl font-bold text-indigo-600">{people}</p>
      {isFull && <p className="mt-1 text-sm font-medium text-rose-700">Aforo completo</p>}
      {isEmpty && <p className="mt-1 text-sm font-medium text-rose-700">Vacio</p>}
      <p>Quedan {free} plazas</p>
      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={() => setPeople(people - 1)}
          className="rounded-lg bg-lime-300 px-4 py-2 disabled:cursor-not-allowed disabled:opacity-40"
          disabled={isEmpty}
        >
          Disminuir
        </button>
        <button
          type="button"
          onClick={() => setPeople(people + 1)}
          className="rounded-lg bg-indigo-500 text-white px-4 py-2 disabled:cursor-not-allowed disabled:opacity-40"
          disabled={isFull}
        >
          Aumentar
        </button>
      </div>
    </section>
  );
}

export default Contador;
