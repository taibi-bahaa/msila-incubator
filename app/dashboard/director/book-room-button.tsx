"use client";

import { DoorOpen } from "lucide-react";
import { toast } from "sonner";

export function BookRoomButton() {
  return (
    <button
      type="button"
      onClick={() =>
        toast.success("Room 402 Booked for Final Pitch", {
          description: "The director schedule has been updated for the demo.",
        })
      }
      className="inline-flex h-10 items-center gap-2 rounded-full border border-[#4ce346]/55 px-4 text-xs font-black text-[#4ce346] transition hover:bg-[#4ce346]/10"
    >
      <DoorOpen size={15} aria-hidden="true" />
      Book Room
    </button>
  );
}
