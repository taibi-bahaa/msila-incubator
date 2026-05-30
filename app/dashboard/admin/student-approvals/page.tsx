import { BadgeCheck, FileCheck2, IdCard, MailCheck, ScanFace } from "lucide-react";
import { DemoFeaturePage } from "@/components/dashboard/demo-feature-page";

export default function AdminStudentApprovalsPage() {
  return (
    <DemoFeaturePage
      eyebrow="KYC Operations"
      title="Student Approval Command Center"
      description="A production-style review room for identity checks, official student ID validation, selfie verification, and welcome-email handoff."
      metrics={[
        { label: "Pending KYC", value: "12", detail: "Students waiting for document review.", icon: IdCard },
        { label: "Ready to Approve", value: "7", detail: "Clean applications with matching identity files.", icon: BadgeCheck },
        { label: "Needs Follow-up", value: "3", detail: "Missing department or unclear document uploads.", icon: FileCheck2 },
        { label: "Email Queue", value: "18", detail: "Brevo templates staged for account activation.", icon: MailCheck },
      ]}
      cards={[
        { title: "Document Pair Review", description: "Side-by-side student ID and selfie comparison with confidence notes and file metadata.", meta: "Verification", icon: ScanFace },
        { title: "Approval Checklist", description: "Confirm university email, department, Decree 1275 intent, and project ownership before status change.", meta: "Governance", icon: BadgeCheck },
        { title: "Automated Welcome Email", description: "After approval, send a prepared onboarding email with dashboard access and next-step instructions.", meta: "Communication", icon: MailCheck },
      ]}
      table={{
        title: "Mock Approval Queue",
        description: "Design-only preview of the richer KYC queue that will later read and mutate Supabase rows.",
        headers: ["Student", "Department", "Document State", "Risk Signal"],
        rows: [
          ["Amina Ferhat", "Faculty of Technology", "ID + selfie uploaded", "Low"],
          ["Laila Cheniti", "Biology and Agronomy", "Selfie needs retake", "Medium"],
          ["Yacine Guettal", "Electrical Engineering", "Student ID pending", "Medium"],
        ],
      }}
      checklist={[
        "Attach signed storage URLs for private KYC viewing.",
        "Write approval/rejection audit events to Supabase.",
        "Queue Brevo transactional email after status change.",
        "Expose reviewer identity and timestamp in the admin table.",
      ]}
    />
  );
}
