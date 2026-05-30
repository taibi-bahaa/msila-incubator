import { Activity, FileStack, FolderKanban, GitBranch, ShieldCheck } from "lucide-react";
import { DemoFeaturePage } from "@/components/dashboard/demo-feature-page";

export default function AdminProjectGovernancePage() {
  return (
    <DemoFeaturePage
      eyebrow="Project Governance"
      title="Decree 1275 Project Control Room"
      description="A governance workspace for tracking project status, ownership, mentor assignment readiness, patent readiness, and lifecycle risk."
      metrics={[
        { label: "Active Projects", value: "39", detail: "Operational incubator projects in the public narrative.", icon: FolderKanban },
        { label: "Patent Ratio", value: "1:1", detail: "Projects are tracked against patent filing intent.", icon: FileStack },
        { label: "Policy Checks", value: "24", detail: "Mock governance controls across student and project records.", icon: ShieldCheck },
        { label: "Pipeline Events", value: "128", detail: "Lifecycle changes prepared for audit logging.", icon: Activity },
      ]}
      cards={[
        { title: "Pipeline Status Board", description: "Move projects between pending KYC, approved mentorship, pitch-ready, and post-panel states.", meta: "Lifecycle", icon: GitBranch },
        { title: "Patent & IP Readiness", description: "Track INAPI file preparation, invention disclosure notes, and missing intellectual-property documents.", meta: "IP Track", icon: FileStack },
        { title: "Mentor Assignment Matrix", description: "Preview professor matching by faculty, lab dependency, and project sector before backend automation.", meta: "Mentorship", icon: FolderKanban },
      ]}
      table={{
        title: "Governance Snapshot",
        description: "A design preview for administrators to compare ownership, status, and next action.",
        headers: ["Project", "Owner", "Current Stage", "Next Admin Action"],
        rows: [
          ["AgriSense Smart Irrigation", "Amina Ferhat", "pending_kyc", "Validate identity files"],
          ["BioPack Natural Packaging", "Laila Cheniti", "approved", "Assign BioLab mentor"],
          ["Campus Connect Marketplace", "Sara Haddad", "pitch_ready", "Prepare panel room"],
        ],
      }}
      checklist={[
        "Persist status-change history in an audit table.",
        "Add mentor assignment relations between projects and professors.",
        "Attach patent documents and INAPI milestones.",
        "Add admin-only filters by department, status, and risk.",
      ]}
    />
  );
}
