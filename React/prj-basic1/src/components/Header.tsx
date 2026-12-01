type HeaderProps = { title: string; subtitle: string}

function Header({title,subtitle}: HeaderProps) {

  return (
    <header className="bg-emerald-700 px-6 py-8 text-white">
      <h1 className="text-4xl font-bold">{title}</h1>
      <p className="mt-1 text-emerald-100">{subtitle}</p>
    </header>
  );
}

export default Header
