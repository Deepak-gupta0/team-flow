"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

export function useTaskDrawer() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  const activeTaskId = searchParams.get("task");

  const openTask = useCallback(
    (taskId: string) => {

      // Queries ko lagana. url me .
      const params = new URLSearchParams(searchParams.toString());
      params.set("task", taskId);
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [pathname, searchParams, router],
  );

  const closeTask = useCallback(() => {
    //Queries ko hatana url me se.
    const params = new URLSearchParams(searchParams.toString());
    params.delete("task");
    const qs = params.toString();
    router.replace(qs? `${pathname}?${qs}` : pathname, {scroll: false});
  }, [pathname, searchParams, router]);

  return { activeTaskId, openTask, closeTask };
}
