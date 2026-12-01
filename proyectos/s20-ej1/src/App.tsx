import MemberCard from './components/MemberCard';
import type { Member } from './types/Member';

export default function App() {
  const lucia: Member = {
    name: 'Lucía Gómez',
    level: 3,
    court: 4,
    matches: 42,
    since: 2021,
    paid: true,
  };

  const carmen: Member = {
    name: 'Carmen Ruiz',
    level: 2,
    court: 1,
    matches: 18,
    since: 2023,
    paid: false,
  };

  return (
    <main className="mx-auto flex max-w-md flex-col gap-4 p-6">
      <MemberCard
        name={lucia.name}
        level={lucia.level}
        court={lucia.court}
        matches={lucia.matches}
        since={lucia.since}
        paid={lucia.paid}
      />
      <MemberCard
        name={carmen.name}
        level={carmen.level}
        court={carmen.court}
        matches={carmen.matches}
        since={carmen.since}
        paid={carmen.paid}
      />
    </main>
  );
}
