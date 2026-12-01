import Avatar from './Avatar';

type MemberCardProps = {
  name: string;
  level: number;
  court: number;
  matches: number;
  since: number;
  paid: boolean;
};

export default function MemberCard({ name, level, court, matches, since, paid }: MemberCardProps) {
  return (
    <article className="rounded-xl border border-gray-200 p-4 shadow">
      <Avatar name={name} />
      <h2>{name}</h2>
      <p>
        Nivel {level} · Pista {court}
      </p>
      <p className={paid ? 'font-semibold text-green-600' : 'font-semibold text-red-600'}>
        {paid ? 'Al día' : 'Cuota pendiente'}
      </p>
      <p>Partidos jugados: {matches}</p>
      <p>Socia desde: {since}</p>
    </article>
  );
}
