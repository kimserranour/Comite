"use client";

import { CommitteeParticipants } from "@/modules/committee/participants";

export default function CommitteeParticipantsPage() {
  return (
    <div className="flex h-full flex-col gap-5 p-6">
      <CommitteeParticipants />
    </div>
  );
}
