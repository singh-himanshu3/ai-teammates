import { workerMessage } from "@/lib/web-only"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty"

export function WebOnlyNotice() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>AI Teammates web preview</EmptyTitle>
        <EmptyDescription>
          {workerMessage}{" "}
          <a href="https://github.com/singh-himanshu3/ai-teammates#run-locally">
            Open the local setup guide
          </a>
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  )
}
