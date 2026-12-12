import { ArrowUpRight, Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

export type ContactIconKind =
  | "email"
  | "phone"
  | "chat"
  | "pin"
  | "clock"
  | "arrow";

const ICONS = {
  email: Mail,
  phone: Phone,
  chat: MessageCircle,
  pin: MapPin,
  clock: Clock3,
  arrow: ArrowUpRight,
} as const;

export function ContactIcon({ kind }: { kind: ContactIconKind }) {
  const Component = ICONS[kind];
  return <Component className="size-[22px] shrink-0" strokeWidth={1.3} aria-hidden="true" />;
}