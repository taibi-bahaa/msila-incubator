import { Bell, CalendarClock, GraduationCap, SlidersHorizontal } from "lucide-react";
import { DemoFeaturePage } from "@/components/dashboard/demo-feature-page";

export default function ProfessorSettingsPage() {
  return (
    <DemoFeaturePage
      eyebrow="Teacher Settings"
      title="Mentorship Preferences"
      description="A configuration page for academic expertise, review availability, notification preferences, and pitch panel participation."
      metrics={[
        { label: "Expertise Tags", value: "7", detail: "AI, biotech, business model, IP, FabLab, BioLab, pitch.", icon: GraduationCap },
        { label: "Review Window", value: "48h", detail: "Default response SLA for student project review.", icon: CalendarClock },
        { label: "Notifications", value: "On", detail: "Dashboard and email reminders for mentorship events.", icon: Bell },
        { label: "Preferences", value: "12", detail: "Mock controls for future professor configuration.", icon: SlidersHorizontal },
      ]}
      cards={[
        { title: "Availability Planner", description: "Set weekly office hours, review blocks, and pitch panel blackout dates.", meta: "Schedule", icon: CalendarClock },
        { title: "Mentorship Scope", description: "Define preferred faculties, project types, lab tracks, and maximum active student teams.", meta: "Matching", icon: GraduationCap },
        { title: "Alert Rules", description: "Control reminders for pending reviews, message replies, and upcoming pitch sessions.", meta: "Notifications", icon: Bell },
      ]}
      table={{
        title: "Preference Preview",
        description: "UI-only setting rows that can later persist into a professor_preferences table.",
        headers: ["Setting", "Demo Value", "Used By", "Impact"],
        rows: [
          ["Maximum active teams", "6", "Mentor matching", "Prevents overload"],
          ["Preferred review days", "Sunday, Tuesday", "Project queue", "Better scheduling"],
          ["Pitch panel availability", "Monthly", "Director dashboard", "Panel planning"],
        ],
      }}
      checklist={[
        "Persist professor availability and expertise tags.",
        "Use preferences to recommend mentor assignments.",
        "Sync pitch panel availability to director scheduling.",
        "Add notification preferences for email and dashboard alerts.",
      ]}
    />
  );
}
