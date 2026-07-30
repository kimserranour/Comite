import {
  BookOpenCheck,
  CalendarCheckIcon,
  CalendarMinus,
  ClipboardClock,
  ClipboardPenLine,
  FilePlusIcon,
  FileX,
  LucideIcon,
  MailCheck,
  MessageSquareDot,
  PackageCheck,
  Paperclip,
  PlayCircleIcon,
  Send,
  Signature,
} from "lucide-react";

import { LogbookStepKey } from "./types";

/** Maps each logbook step key to its corresponding Lucide icon component */
export const STEP_ICONS: Record<LogbookStepKey, LucideIcon> = {
  case_added_to_committee: FilePlusIcon,
  case_assigned_to_session: CalendarCheckIcon,
  session_started: PlayCircleIcon,
  pending_dictamen: ClipboardClock,
  resolution_registered: BookOpenCheck,
  in_signature: ClipboardPenLine,
  signature_registered: Signature,
  case_resolved: MessageSquareDot,
  case_delivered: PackageCheck,
  document_attached: Paperclip,
  document_deleted: FileX,
  message_published: Send,
  email_forwarded: MailCheck,
  case_removed_from_session: CalendarMinus,
};

/** Maps each logbook step key to the Tailwind text color class for its icon */
export const STEP_ICON_COLORS: Record<LogbookStepKey, string> = {
  case_added_to_committee: "text-blue-500",
  case_assigned_to_session: "text-yellow-500",
  session_started: "text-pink-500",
  pending_dictamen: "text-orange-500",
  resolution_registered: "text-purple-500",
  in_signature: "text-gray-500",
  signature_registered: "text-blue-500",
  case_resolved: "text-green-500",
  case_delivered: "text-blue-500",
  document_attached: "text-blue-500",
  document_deleted: "text-red-500",
  message_published: "text-green-500",
  email_forwarded: "text-green-500",
  case_removed_from_session: "text-red-500",
};

/** Maps each logbook step key to the Tailwind background color class for its icon circle */
export const STEP_BG_COLORS: Record<LogbookStepKey, string> = {
  case_added_to_committee: "bg-blue-100",
  case_assigned_to_session: "bg-yellow-100",
  session_started: "bg-pink-100",
  pending_dictamen: "bg-orange-100",
  resolution_registered: "bg-purple-100",
  in_signature: "bg-gray-100",
  signature_registered: "bg-blue-100",
  case_resolved: "bg-green-100",
  case_delivered: "bg-blue-100",
  document_attached: "bg-blue-100",
  document_deleted: "bg-red-100",
  message_published: "bg-green-100",
  email_forwarded: "bg-green-100",
  case_removed_from_session: "bg-red-100",
};
