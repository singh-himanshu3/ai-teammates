import { randomUUID } from "node:crypto"
import { auth } from "@clerk/nextjs/server"
import { redirect } from "next/navigation"
import { PlusIcon } from "lucide-react"

import { ChatAvatar } from "@/components/chat-avatar"
import { BotDialog } from "@/components/bot-dialog"
import { Button } from "@/components/ui/button"
import { getUserChats } from "@/queries/bot"
import { isWebOnly } from "@/lib/web-only"
import { WebOnlyNotice } from "@/components/web-only-notice"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty"

export default async function Page() {
  await auth.protect()
  const [chat] = await getUserChats()
  if (chat) redirect(`/chats/${encodeURIComponent(chat.id)}`)
  if (isWebOnly())
    return (
      <main className="flex min-h-svh">
        <WebOnlyNotice />
      </main>
    )
  const avatarSeed = randomUUID()

  return (
    <main className="dark flex min-h-svh bg-background text-foreground">
      <Empty>
        <EmptyHeader>
          <ChatAvatar seed={avatarSeed} className="mb-4" />
          <EmptyTitle>Meet your first bot</EmptyTitle>
          <EmptyDescription>
            Every bot gets its own personality, memory, and face. Spin one up
            and start the conversation.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <BotDialog seed={avatarSeed}>
            <Button variant="secondary">
              <PlusIcon data-icon="inline-start" />
              Create a new bot
            </Button>
          </BotDialog>
        </EmptyContent>
      </Empty>
    </main>
  )
}
