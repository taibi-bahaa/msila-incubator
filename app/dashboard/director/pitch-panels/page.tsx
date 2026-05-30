import { CalendarDays, DoorOpen, Gavel, Presentation, UsersRound } from "lucide-react";
import { DemoFeaturePage } from "@/components/dashboard/demo-feature-page";

export default function DirectorPitchPanelsPage() {
  return (
    <DemoFeaturePage
      eyebrow="Pitch Panel Schedules"
      title="Final Pitch Scheduling Board"
      description="An executive scheduling view for pitch-ready projects, jury composition, room booking, and panel-day readiness."
      metrics={[
        { label: "Pitch Ready", value: "6", detail: "Projects prepared for director scheduling.", icon: Presentation },
        { label: "Jury Members", value: "9", detail: "Faculty, incubator, and external expert seats.", icon: UsersRound },
        { label: "Rooms", value: "4", detail: "Demo booking inventory for pitch sessions.", icon: DoorOpen },
        { label: "Panel Blocks", value: "3", detail: "Morning, afternoon, and reserve jury windows.", icon: CalendarDays },
      ]}
      cards={[
        { title: "Book Room", description: "Reserve room 402 or another incubator-ready space for the final pitch session.", meta: "Logistics", icon: DoorOpen },
        { title: "Jury Composition", description: "Preview jury roles, professor mentors, external experts, and conflict checks.", meta: "Panel", icon: Gavel },
        { title: "Student Notification", description: "Send pitch date, required documents, and arrival instructions through the email center.", meta: "Communication", icon: Presentation },
      ]}
      table={{
        title: "Upcoming Panel Preview",
        description: "Design-only table aligned with projects that move into pitch_ready.",
        headers: ["Project", "Student", "Department", "Proposed Date"],
        rows: [
          ["Campus Connect Marketplace", "Sara Haddad", "Computer Science", "Pending scheduling"],
          ["BioPack Natural Packaging", "Laila Cheniti", "Biology and Agronomy", "Next Thursday"],
          ["AgriSense Smart Irrigation", "Amina Ferhat", "Technology", "Room 402 hold"],
        ],
      }}
      checklist={[
        "Use projects where status = pitch_ready as the source list.",
        "Persist room booking and jury assignments.",
        "Notify students and jury after scheduling.",
        "Add calendar export for panel dates.",
      ]}
    />
  );
}
