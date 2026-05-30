import { FileBadge2, FileUp, GitBranch, Lightbulb, Rocket } from "lucide-react";
import { DemoFeaturePage } from "@/components/dashboard/demo-feature-page";

export default function StudentProjectPage() {
  return (
    <DemoFeaturePage
      eyebrow="My Project"
      title="Decree 1275 Startup Workspace"
      description="A student-facing project cockpit for idea refinement, patent readiness, milestone uploads, and mentor-facing progress."
      metrics={[
        { label: "Project Stage", value: "KYC", detail: "Current demo state before admin approval.", icon: GitBranch },
        { label: "Milestones", value: "4", detail: "Idea, validation, prototype, and pitch readiness.", icon: Rocket },
        { label: "Patent Notes", value: "2", detail: "Draft disclosure and novelty notes prepared for INAPI.", icon: FileBadge2 },
        { label: "Uploads", value: "3", detail: "Business model, project deck, and prototype file placeholders.", icon: FileUp },
      ]}
      cards={[
        { title: "Idea Canvas", description: "Capture the problem, target users, solution, value proposition, and early validation notes.", meta: "Discovery", icon: Lightbulb },
        { title: "Milestone Documents", description: "Upload pitch decks, BMC files, prototype evidence, and mentor review documents.", meta: "Evidence", icon: FileUp },
        { title: "Patent Readiness", description: "Prepare invention claims, novelty signals, and INAPI coordination notes inside the dashboard.", meta: "IP Track", icon: FileBadge2 },
      ]}
      table={{
        title: "Milestone Roadmap",
        description: "UI preview of the student project plan before real task storage is added.",
        headers: ["Milestone", "Owner", "Target", "Status"],
        rows: [
          ["Business Model Canvas", "Student", "Week 1", "Ready for mentor"],
          ["Prototype Evidence", "Student + FabLab", "Week 3", "In progress"],
          ["Pitch Deck", "Student + Professor", "Week 5", "Draft"],
        ],
      }}
      checklist={[
        "Persist milestone tasks linked to project owner_id.",
        "Add secure project document uploads.",
        "Connect professor comments and review history.",
        "Expose patent readiness checklist from admin governance.",
      ]}
    />
  );
}
