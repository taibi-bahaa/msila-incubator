import { FlaskConical, History, KeyRound, QrCode, ShieldCheck } from "lucide-react";
import { DemoFeaturePage } from "@/components/dashboard/demo-feature-page";

export default function StudentLabAccessPage() {
  return (
    <DemoFeaturePage
      eyebrow="Lab Access"
      title="QR Bridge for FabLab and BioLab Entry"
      description="A physical-to-digital lab access concept for temporary QR passes, safety checks, facility booking, and entry history."
      metrics={[
        { label: "Access Pass", value: "15m", detail: "Mock temporary QR validity window.", icon: QrCode },
        { label: "Facilities", value: "3", detail: "Coworking, Manufacturing FabLab, and Biological Innovations Lab.", icon: FlaskConical },
        { label: "Safety Checks", value: "4", detail: "Rules to accept before lab entry.", icon: ShieldCheck },
        { label: "Entry Logs", value: "11", detail: "Historical access events planned for audit trails.", icon: History },
      ]}
      cards={[
        { title: "Generate QR Pass", description: "A large, high-contrast QR access panel for controlled entry during approved lab windows.", meta: "Access", icon: QrCode },
        { title: "Safety Confirmation", description: "Confirm lab rules, equipment access, and supervisor requirements before generating a pass.", meta: "Compliance", icon: ShieldCheck },
        { title: "Facility Permission", description: "Preview eligibility by project status, lab type, and professor approval.", meta: "Authorization", icon: KeyRound },
      ]}
      table={{
        title: "Facility Access Preview",
        description: "Design-only schedule for future lab booking and QR audit events.",
        headers: ["Facility", "Purpose", "Permission", "Next Window"],
        rows: [
          ["Manufacturing FabLab", "3D printed enclosure", "Mentor approval required", "Today 14:00"],
          ["Biological Innovations Lab", "Material test", "BioLab supervisor required", "Tomorrow 09:00"],
          ["Coworking Space", "Team sprint", "Open to approved students", "Anytime"],
        ],
      }}
      checklist={[
        "Create lab bookings and access pass tables.",
        "Generate signed QR tokens with expiry.",
        "Record entry scans and supervisor approvals.",
        "Add facility-specific safety requirements.",
      ]}
    />
  );
}
