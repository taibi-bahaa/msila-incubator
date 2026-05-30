import { CalendarDays, GraduationCap, NotebookTabs, Presentation, UsersRound } from "lucide-react";
import { DemoFeaturePage } from "@/components/dashboard/demo-feature-page";

export default function StudentTrainingPage() {
  return (
    <DemoFeaturePage
      eyebrow="Training & Events"
      title="Founder Learning Calendar"
      description="A student learning hub for incubation workshops, lab sessions, pitch rehearsals, and Decree 1275 event attendance."
      metrics={[
        { label: "Training Hours", value: "85h+", detail: "Incubation training benchmark from the public platform narrative.", icon: GraduationCap },
        { label: "Upcoming Events", value: "6", detail: "Workshops, panels, and lab access sessions in the demo calendar.", icon: CalendarDays },
        { label: "Mentor Sessions", value: "3", detail: "Reserved professor coaching moments.", icon: UsersRound },
        { label: "Pitch Rehearsals", value: "2", detail: "Presentation slots before final jury review.", icon: Presentation },
      ]}
      cards={[
        { title: "Workshop Timeline", description: "Browse business model, digital marketing, legal setup, finance, AI, and biotech training tracks.", meta: "Learning", icon: NotebookTabs },
        { title: "Attendance Wallet", description: "Track workshop attendance, certificates, and training-hour progress for the student file.", meta: "Records", icon: GraduationCap },
        { title: "Pitch Practice", description: "Reserve rehearsal slots and receive structured mentor feedback before pitch panels.", meta: "Presentation", icon: Presentation },
      ]}
      table={{
        title: "Upcoming Demo Events",
        description: "A visual calendar preview ready to connect to a future events table.",
        headers: ["Event", "Track", "Date", "Format"],
        rows: [
          ["Business Model Canvas Sprint", "Pre-incubation", "Monday 10:00", "Workshop"],
          ["FabLab Prototype Briefing", "Facilities", "Tuesday 14:00", "Lab"],
          ["Pitch Storytelling Clinic", "Mentorship", "Thursday 09:30", "Coaching"],
        ],
      }}
      checklist={[
        "Add events and registrations tables.",
        "Track attendance and certificates per student.",
        "Sync professor availability with training sessions.",
        "Support calendar export and reminders.",
      ]}
    />
  );
}
