import { Database, Monitor, Server, Smartphone } from "lucide-react";
import type { CategoryId } from "@/data/portfolio";

const ICONS = {
  backend: Server,
  mobile: Smartphone,
  fullstack: Monitor,
  data: Database,
} as const;

export default function CategoryIcon({
  id,
  className = "h-4 w-4",
}: {
  id: CategoryId;
  className?: string;
}) {
  const Icon = ICONS[id];
  return <Icon aria-hidden className={className} strokeWidth={1.6} />;
}
