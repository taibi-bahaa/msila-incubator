import { BellRing, Mail, Megaphone, Send, UsersRound } from "lucide-react";
import { DemoFeaturePage } from "@/components/dashboard/demo-feature-page";

export default function AdminEmailCenterPage() {
  return (
    <DemoFeaturePage
      eyebrow="Brevo Communication"
      title="Email & Notification Center"
      description="A polished communication console for welcome emails, missing-information requests, cohort broadcasts, and operational announcements."
      metrics={[
        { label: "Templates", value: "8", detail: "Welcome, missing docs, approval, event reminder, and pitch notices.", icon: Mail },
        { label: "Broadcast Lists", value: "5", detail: "Students, professors, admins, lab teams, and jury members.", icon: UsersRound },
        { label: "Queued Messages", value: "42", detail: "Prepared transactional messages for future Brevo integration.", icon: Send },
        { label: "Alerts", value: "6", detail: "High-priority communication moments in the incubator flow.", icon: BellRing },
      ]}
      cards={[
        { title: "Template Builder", description: "Preview subject, sender identity, dynamic tokens, and message blocks before connecting Brevo SMTP.", meta: "Content", icon: Mail },
        { title: "Cohort Broadcast", description: "Segment students by project stage, department, or event eligibility before sending announcements.", meta: "Audience", icon: Megaphone },
        { title: "Delivery Health", description: "Design for future bounce tracking, open rate visibility, and failed-delivery recovery.", meta: "Operations", icon: BellRing },
      ]}
      table={{
        title: "Template Library",
        description: "The future admin UI will let teams edit and trigger these templates from real events.",
        headers: ["Template", "Audience", "Trigger", "Tone"],
        rows: [
          ["Welcome to BISpace", "Approved students", "KYC approved", "Encouraging"],
          ["Missing Information", "Pending students", "Admin review", "Clear and corrective"],
          ["Pitch Panel Scheduled", "Student + jury", "Professor action", "Formal"],
        ],
      }}
      checklist={[
        "Connect Brevo SMTP/API with secure server-side credentials.",
        "Store editable email templates in Supabase.",
        "Add delivery logs and retry states.",
        "Support Arabic/French/English template variants.",
      ]}
    />
  );
}
