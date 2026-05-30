import { Activity, DatabaseZap, HardDrive, KeyRound, ShieldAlert } from "lucide-react";
import { DemoFeaturePage } from "@/components/dashboard/demo-feature-page";

export default function DeveloperDatabaseHealthPage() {
  return (
    <DemoFeaturePage
      consoleMode
      eyebrow="Database Health"
      title="Supabase Observability Console"
      description="A high-contrast technical dashboard for schema status, realtime channels, security advisories, and backend readiness."
      metrics={[
        { label: "Tables", value: "5", detail: "profiles, projects, blog_posts, support_tickets, ticket_messages.", icon: DatabaseZap },
        { label: "Realtime", value: "On", detail: "Ticket messages subscribe through Supabase Realtime.", icon: Activity },
        { label: "Storage", value: "KYC", detail: "Student documents target the kyc-documents bucket.", icon: HardDrive },
        { label: "Security Debt", value: "RLS", detail: "profiles/projects need full production RLS policies.", icon: ShieldAlert },
      ]}
      cards={[
        { title: "Schema Map", description: "Inspect table responsibilities, relationships, and planned migrations before adding backend logic.", meta: "Database", icon: DatabaseZap },
        { title: "Realtime Channels", description: "Monitor ticket message inserts, admin support room subscriptions, and visitor chat delivery.", meta: "WebSocket", icon: Activity },
        { title: "Security Advisor Queue", description: "Track RLS, auth policies, service-role exposure, and password protection hardening.", meta: "Security", icon: KeyRound },
      ]}
      table={{
        title: "Backend Readiness Matrix",
        description: "A developer-facing preview of the current backend areas and next hardening tasks.",
        headers: ["Area", "Current State", "Risk", "Next Step"],
        rows: [
          ["profiles", "Seeded demo users", "RLS disabled", "Add role policies"],
          ["projects", "Pipeline data seeded", "RLS disabled", "Owner/admin policies"],
          ["support_tickets", "Realtime ready", "Low", "Add admin claim flow"],
          ["blog_posts", "CMS UI ready", "Medium", "Publish workflow policies"],
        ],
      }}
      checklist={[
        "Enable RLS after writing role-aware policies.",
        "Add database migration files to version control.",
        "Create storage policies for private KYC files.",
        "Monitor Vercel function errors and Supabase logs.",
      ]}
    />
  );
}
