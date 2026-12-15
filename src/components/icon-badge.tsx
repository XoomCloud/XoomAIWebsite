import Image from "next/image";
import { Icon, type IconName } from "@/components/icon";
import { cn } from "@/lib/utils";

// The same department keeps its colour and face across the directory, demos and campaigns.
const teams = {
  sales: ["TrendingUp", "Target", "UserCheck", "Home", "ShoppingCart", "Rocket"],
  support: ["Headphones", "Phone", "PhoneCall", "MessageSquare", "HeartPulse", "Stethoscope", "UtensilsCrossed"],
  assistant: ["Briefcase", "Mail", "Inbox", "FileText", "Calendar", "Clock", "ClipboardList", "CalendarClock", "AlarmClock", "Mailbox"],
  accounts: ["Banknote", "Receipt", "BarChart3", "LineChart", "Gauge"],
  operations: ["Workflow", "Network", "Truck", "HardHat", "Building", "Building2", "Layers", "Boxes", "Plug", "Settings", "RefreshCw", "Zap"],
  marketing: ["Sparkles", "Globe"],
  people: ["Users", "GraduationCap"],
  knowledge: ["BookOpen", "Database", "Search", "FileSearch", "Scale", "Brain", "Gavel"],
  chief: ["ShieldCheck", "Server", "Cpu", "Bot", "EyeOff", "KeyRound", "Lock", "FileCheck2"],
} as const satisfies Record<string, readonly IconName[]>;

type Team = keyof typeof teams;
const department = new Map<IconName, Team>();
for (const team of Object.keys(teams) as Team[]) {
  for (const name of teams[team]) department.set(name, team);
}

export function EmployeeAvatar({ team, size = 40, className }: { team: Team; size?: number; className?: string }) {
  return <Image src={`/images/xoomhq/roles/${team}.svg`} width={size} height={size} alt="" className={className} />;
}

export function IconBadge({ name, size = "md", className }: {
  name: IconName;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  return (
    <span aria-hidden="true" className={cn("hq-role-mark", `hq-role-mark-${size}`, className)}>
      <EmployeeAvatar team={department.get(name) ?? "chief"} size={48} />
      <span className="hq-role-tool"><Icon name={name} /></span>
    </span>
  );
}
