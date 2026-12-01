import { AppShell } from "@/components/layout/app-shell";
import { Feed } from "@/components/feed/feed";
import { StoriesRow } from "@/components/feed/stories-row";

export default function HomePage() {
  return (
    <AppShell>
      <div className="space-y-4 max-w-[720px] mx-auto">
        <StoriesRow />
        <Feed />
      </div>
    </AppShell>
  );
}
