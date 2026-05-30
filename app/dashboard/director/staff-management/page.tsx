import { BadgePlus, GraduationCap, ShieldCheck, UserCog, UsersRound } from "lucide-react";
import { StaffManagementPanel } from "../staff-management-panel";
import { DemoFeaturePage } from "@/components/dashboard/demo-feature-page";

export default function DirectorStaffManagementPage() {
  return (
    <main className="mx-auto max-w-7xl space-y-7">
      <DemoFeaturePage
        eyebrow="Staff Management"
        title="Invite and Coordinate Incubator Staff"
        description="A director-level workspace for creating staff accounts, preparing role assignments, and understanding the operating team around BISpace."
        metrics={[
          { label: "Staff Roles", value: "2", detail: "Director can create admin and professor accounts.", icon: UserCog },
          { label: "Admin Agents", value: "4", detail: "KYC, communication, governance, and support desk coverage.", icon: ShieldCheck },
          { label: "Professors", value: "12", detail: "Mentorship coverage across faculties and laboratories.", icon: GraduationCap },
          { label: "Invites", value: "Live", detail: "The invitation API creates Supabase Auth users for staff.", icon: BadgePlus },
        ]}
        cards={[
          { title: "Secure Staff Creation", description: "Create admin/professor accounts with a temporary password and profile row.", meta: "Identity", icon: BadgePlus },
          { title: "Profile Completion", description: "Staff members later enrich their own profile with picture, bio, phone, and social links.", meta: "Self-service", icon: UsersRound },
          { title: "Role Visibility", description: "Director and developer accounts can browse staff and students in the accounts registry.", meta: "Governance", icon: UserCog },
        ]}
        checklist={[
          "Add invite expiration and password reset email.",
          "Add staff departments, expertise tags, and availability.",
          "Create director-only staff update and deactivate actions.",
          "Add audit logs for account creation and role changes.",
        ]}
      />
      <StaffManagementPanel />
    </main>
  );
}
