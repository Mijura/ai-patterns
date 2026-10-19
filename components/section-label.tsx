export function SectionLabel({
  id,
  index,
  children,
}: {
  id: string;
  index: string;
  children: React.ReactNode;
}) {
  return (
    <h2
      id={id}
      className="flex items-baseline gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-white"
    >
      <span>{index}</span>
      <span>{children}</span>
    </h2>
  );
}
