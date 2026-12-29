import {
  Briefcase,
  Building2,
  Code2,
  Cpu,
  Palette,
  RefreshCw,
  Rocket,
  ShoppingBag,
} from "lucide-react";
import type { ServiceIconName } from "@/config/services";

const iconMap = {
  Building2,
  Briefcase,
  Rocket,
  Code2,
  ShoppingBag,
  RefreshCw,
  Palette,
  Cpu,
};

export function ServiceIcon({
  name,
  className = "h-6 w-6",
}: {
  name: ServiceIconName;
  className?: string;
}) {
  const Icon = iconMap[name] ?? Code2;
  return <Icon className={className} aria-hidden="true" />;
}
