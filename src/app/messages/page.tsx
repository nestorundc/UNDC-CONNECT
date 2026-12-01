import { AppShell } from "@/components/layout/app-shell";
import { MessagesView } from "@/components/messenger/messages-view";

export default function MessagesPage() {
  return <AppShell hideRight><MessagesView /></AppShell>;
}
