"use client";

import { usePathname } from "next/navigation";
import { ProfileAside } from "@/components/profile-aside";

export function SiteColumns({ children }: { children: React.ReactNode }) {
  const onHome = usePathname() === "/";

  return (
    <div className="mt-16 flex flex-1 flex-col lg:mt-20 lg:grid lg:grid-cols-[minmax(220px,280px)_minmax(0,40rem)] lg:justify-between lg:gap-20">
      <ProfileAside isHome={onHome} className={onHome ? undefined : "max-lg:hidden"} />
      <div className={`min-w-0 lg:mt-0 ${onHome ? "mt-10" : ""}`}>{children}</div>
    </div>
  );
}
