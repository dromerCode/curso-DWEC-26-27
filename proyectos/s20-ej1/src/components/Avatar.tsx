type AvatarProps = {
  name: string;
};

export default function Avatar({ name }: AvatarProps) {
  const initials = name
    .split(` `)
    .map((word) => word.charAt(0))
    .join('');
  return (
    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
      {initials}
    </div>
  );
}
