import MyTaskShimmerEffect from "@/components/shimmer-effect/my-tasks-shimmer-effect";
import { MyTasksClient } from "@/features/tasks/components/my-tasks-client";
import { Suspense } from "react";

export default function page() {
  return (
    <Suspense fallback={<MyTaskShimmerEffect />}>
      <MyTasksClient initialTasks={[]}/>
    </Suspense>
  )
}
