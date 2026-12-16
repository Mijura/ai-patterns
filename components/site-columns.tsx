export function SiteColumns({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto mt-16 flex w-full max-w-3xl flex-1 flex-col lg:mt-20">
      {children}
    </div>
  );
}
