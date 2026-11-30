import { SignUp } from "@clerk/nextjs"
import { Suspense } from "react"
import { WebOnlyNotice } from "@/components/web-only-notice"
import { isWebOnly } from "@/lib/web-only"

export default function SignUpPage() {
  return (
    <main className="flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center gap-4 px-4 py-12">
      {isWebOnly() && (
        <div>
          <WebOnlyNotice />
        </div>
      )}
      <Suspense fallback={<p role="status">Loading sign up…</p>}>
        <SignUp />
      </Suspense>
    </main>
  )
}
