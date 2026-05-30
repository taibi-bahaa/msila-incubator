import { Bell, KeyRound, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { DemoFeaturePage } from "@/components/dashboard/demo-feature-page";

export default function AdminSettingsPage() {
  return (
    <DemoFeaturePage
      eyebrow="Admin Settings"
      title="Operations Configuration"
      description="A settings hub for approval rules, notification behavior, support desk hours, and secure operational preferences."
      metrics={[
        { label: "Approval Rules", value: "6", detail: "Mock controls for KYC completeness and Decree 1275 readiness.", icon: ShieldCheck },
        { label: "Support Hours", value: "08-16", detail: "Live chat window aligned with center availability.", icon: Bell },
        { label: "Role Policies", value: "5", detail: "Student, professor, admin, director, and developer access boundaries.", icon: KeyRound },
        { label: "System Toggles", value: "12", detail: "Presentation controls prepared for production configuration.", icon: SlidersHorizontal },
      ]}
      cards={[
        { title: "KYC Rule Presets", description: "Configure whether student ID, selfie, department, and university email are mandatory before approval.", meta: "Validation", icon: ShieldCheck },
        { title: "Support Desk Availability", description: "Tune the visitor chat handoff window and the fallback FAQ behavior for off-hours.", meta: "Support", icon: Bell },
        { title: "Admin Security", description: "Prepare 2FA prompts, session timeout settings, and sensitive action confirmation patterns.", meta: "Access", icon: KeyRound },
      ]}
      table={{
        title: "Settings Preview",
        description: "UI-only controls that can later map to a Supabase settings table.",
        headers: ["Setting", "Current Demo Value", "Owner", "Impact"],
        rows: [
          ["Live support window", "08:00 - 16:00", "Admin", "Visitor ticket creation"],
          ["Default project status", "pending_kyc", "Admin", "Application pipeline"],
          ["Email language", "Visitor preference", "Admin", "Brevo template choice"],
        ],
      }}
      checklist={[
        "Create a settings table with role-scoped update policies.",
        "Add server validation for live support hours.",
        "Store localized email template preferences.",
        "Add audit logging for critical setting changes.",
      ]}
    />
  );
}
