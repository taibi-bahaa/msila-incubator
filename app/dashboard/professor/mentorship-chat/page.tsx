import { Bot, MessageSquareText, Send, Sparkles, UsersRound } from "lucide-react";
import { DemoFeaturePage } from "@/components/dashboard/demo-feature-page";

export default function ProfessorMentorshipChatPage() {
  return (
    <DemoFeaturePage
      eyebrow="Mentorship Chat"
      title="Professor-to-Team Communication Hub"
      description="A future realtime workspace for supervising project teams, sending guidance, and keeping mentorship context tied to each Decree 1275 project."
      metrics={[
        { label: "Active Threads", value: "8", detail: "Team conversations prepared for realtime messaging.", icon: MessageSquareText },
        { label: "Student Teams", value: "6", detail: "Mentored groups across FabLab, BioLab, and software tracks.", icon: UsersRound },
        { label: "Draft Replies", value: "4", detail: "Saved coaching notes waiting to be sent.", icon: Send },
        { label: "AI Summaries", value: "Beta", detail: "Future assistant summaries for long mentorship threads.", icon: Bot },
      ]}
      cards={[
        { title: "Team Thread List", description: "Group conversations by project, urgency, unread status, and next milestone date.", meta: "Realtime", icon: MessageSquareText },
        { title: "Structured Coaching Notes", description: "Send feedback using templates for business model, prototype, patent, or pitch improvements.", meta: "Mentorship", icon: Sparkles },
        { title: "Milestone Context", description: "Show the current project status and key files next to the conversation for faster decisions.", meta: "Context", icon: UsersRound },
      ]}
      table={{
        title: "Conversation Preview",
        description: "A visual mock of the mentorship inbox before message persistence is added.",
        headers: ["Team", "Latest Topic", "Priority", "Next Step"],
        rows: [
          ["BioPack Natural Packaging", "Lab testing schedule", "High", "Confirm BioLab window"],
          ["AgriSense Smart Irrigation", "Prototype sensor choice", "Medium", "Share feedback notes"],
          ["Campus Connect Marketplace", "Pitch narrative", "Medium", "Review deck"],
        ],
      }}
      checklist={[
        "Create mentorship_threads and mentorship_messages tables.",
        "Subscribe to Supabase Realtime per project/team.",
        "Add file references and project milestones inside threads.",
        "Notify students when professors reply.",
      ]}
    />
  );
}
