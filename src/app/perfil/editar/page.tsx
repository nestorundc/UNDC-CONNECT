import { AppShell } from "@/components/layout/app-shell";
import { ProfileEditor } from "@/components/profile/profile-editor";

export default function EditarPerfilPage() {
  return (
    <AppShell hideRight>
      <div className="max-w-[760px] mx-auto">
        <ProfileEditor />
      </div>
    </AppShell>
  );
}
