import { AlertTriangle, Bug, Code2, GitPullRequest, Wrench } from "lucide-react";
import { DemoFeaturePage } from "@/components/dashboard/demo-feature-page";

export default function DeveloperBugReportsPage() {
  return (
    <DemoFeaturePage
      consoleMode
      eyebrow="Bug Reports"
      title="Technical Ticket Triage"
      description="A console-style bug intake board for support tickets, runtime issues, realtime connection failures, and deployment regressions."
      metrics={[
        { label: "Open Bugs", value: "7", detail: "Mock technical tickets queued for developer review.", icon: Bug },
        { label: "Critical", value: "1", detail: "High-priority issue affecting demo flow.", icon: AlertTriangle },
        { label: "Fix Branches", value: "3", detail: "Planned patches ready for GitHub workflow.", icon: GitPullRequest },
        { label: "Components", value: "18", detail: "UI surfaces monitored for regression risk.", icon: Code2 },
      ]}
      cards={[
        { title: "Bug Intake Pipeline", description: "Sort visitor/admin technical tickets by severity, route, browser, and reproduction status.", meta: "Triage", icon: Bug },
        { title: "Regression Checklist", description: "Track whether login, chat, upload, dashboards, and PWA flows still pass after each release.", meta: "QA", icon: Wrench },
        { title: "Release Notes Draft", description: "Prepare fixes for commit, deployment, and judge-facing changelog summaries.", meta: "Delivery", icon: GitPullRequest },
      ]}
      table={{
        title: "Technical Ticket Preview",
        description: "UI-only developer queue that can later merge support_tickets with diagnostics metadata.",
        headers: ["Issue", "Route", "Severity", "Owner"],
        rows: [
          ["Mobile menu tap area", "/", "Resolved", "Frontend"],
          ["Live support hours confusion", "/api/chat", "Medium", "Support"],
          ["KYC upload retry", "/apply", "High", "Backend"],
        ],
      }}
      checklist={[
        "Add bug_reports table linked to support_tickets.",
        "Capture route, browser, device, and screenshot metadata.",
        "Add status transitions from triage to fixed.",
        "Create release-health checklist per deployment.",
      ]}
    />
  );
}
