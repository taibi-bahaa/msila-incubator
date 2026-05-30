import { ClipboardList, FileSearch, MessageSquareText, PenLine, UsersRound } from "lucide-react";
import { DemoFeaturePage } from "@/components/dashboard/demo-feature-page";

export default function ProfessorPendingProjectsPage() {
  return (
    <DemoFeaturePage
      eyebrow="Academic Review"
      title="Pending Project Review Studio"
      description="A professor workspace for evaluating student project briefs, requesting revisions, and preparing accepted teams for mentorship."
      metrics={[
        { label: "Pending Reviews", value: "5", detail: "Student proposals awaiting academic feedback.", icon: ClipboardList },
        { label: "Revision Drafts", value: "2", detail: "Projects that need stronger validation evidence.", icon: PenLine },
        { label: "Mentor Matches", value: "4", detail: "Suggested professor-to-team alignments.", icon: UsersRound },
        { label: "Unread Notes", value: "9", detail: "Student questions ready for future messaging.", icon: MessageSquareText },
      ]}
      cards={[
        { title: "Proposal Review Card", description: "Read the project title, description, department, and Decree 1275 intent in a compact review surface.", meta: "Review", icon: FileSearch },
        { title: "Revision Request", description: "Preview structured comments for missing problem evidence, prototype scope, or patent novelty.", meta: "Feedback", icon: PenLine },
        { title: "Mentor Recommendation", description: "Match projects with professors by faculty, topic, lab dependency, and availability.", meta: "Matching", icon: UsersRound },
      ]}
      table={{
        title: "Pending Review Preview",
        description: "UI-only queue that can later connect to projects where status = pending_review.",
        headers: ["Project", "Department", "Review Focus", "Suggested Action"],
        rows: [
          ["Solar Lab Bench Controller", "Electrical Engineering", "Prototype safety", "Request circuit diagram"],
          ["Smart Recycling Sorter", "Technology", "Market validation", "Ask for user interviews"],
          ["EduTrack Mobile", "Computer Science", "Scope clarity", "Approve with mentor notes"],
        ],
      }}
      checklist={[
        "Connect to projects filtered by pending_review.",
        "Persist professor comments and revision requests.",
        "Add approve/revision server actions with audit logs.",
        "Notify students through dashboard and email center.",
      ]}
    />
  );
}
