// XoomHQ web symbols. Open paths stay readable at control sizes;
// the softly filled silhouettes echo the employee illustrations.
import type { SVGProps } from "react";

type SymbolProps = SVGProps<SVGSVGElement> & { size?: number };

function symbol(lines: string, surface?: string) {
  return function WorkspaceSymbol({ size = 24, strokeWidth = 1.7, ...props }: SymbolProps) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
        {surface && <path d={surface} fill="currentColor" fillOpacity=".12" />}
        {lines && <path d={lines} />}
      </svg>
    );
  };
}

export const ArrowRight = symbol("M4.5 12h14m-5-5.5L19 12l-5.5 5.5");
export const ArrowLeft = symbol("M19.5 12h-14m5 5.5L5 12l5.5-5.5");
export const ArrowDown = symbol("M12 4.5v14m-5.5-5L12 19l5.5-5.5");
export const ArrowUpRight = symbol("M6 18 17.5 6.5M7.5 6.5h10v10");
export const ChevronLeft = symbol("m14.5 6-6 6 6 6");
export const ChevronRight = symbol("m9.5 6 6 6-6 6");
export const ChevronDown = symbol("m6 9.5 6 6 6-6");
export const X = symbol("m6.5 6.5 11 11m0-11-11 11");
export const Menu = symbol("M4 8h16M4 16h11");
export const Check = symbol("m4.5 12.5 5 5L20 6.8");
export const CheckCheck = symbol("m2.5 12 4.2 4.2 9-9m-4.3 7.2 2.1 2.1 8-8.2");
const disc = "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z";
export const CheckCircle2 = symbol("m7.7 12 2.9 3 5.8-6", disc);
export const HelpCircle = symbol("M9.2 9a3 3 0 0 1 5.8.5c0 2.2-3 2.6-3 4.6m0 2.6v.2", disc);
export const Clock = symbol("M12 6.5V12l4.4 2.5", disc);
export const Clock3 = Clock;
export const AlertTriangle = symbol("M12 8.8v4.6m0 2.8v.2","M10.1 4.8q1.9-3.2 3.8 0l7 12.4q1.5 2.8-1.8 2.8H4.9q-3.3 0-1.8-2.8Z");
export const Download = symbol("M12 3v12m-4-4 4 4 4-4M4 16v2q0 2 2 2h12q2 0 2-2v-2");
export const Expand = symbol("M4 9V5q0-1 1-1h4m6 0h4q1 0 1 1v4m0 6v4q0 1-1 1h-4m-6 0H5q-1 0-1-1v-4");
export const ExternalLink = symbol("M13.5 4.5h6v6m-8 2 7.6-7.6M9 5H6q-2 0-2 2v11q0 2 2 2h11q2 0 2-2v-3");
export const Play = symbol("","M8 5q0-1 1.3-.2l10 6.3q1.3.9 0 1.8l-10 6.3Q8 20 8 19Z");
export const RotateCcw = symbol("M4.2 10a8 8 0 1 1 1.7 7M4 4.5V10h5.5");
export const RefreshCw = RotateCcw;
export const Phone = symbol("","M5.6 3.8q1.4-.9 2.1.4L10 8q.6 1-.3 1.8l-1.4 1.5q1.6 3.4 4.7 4.8l1.7-1.6q.8-.8 1.8-.2l3.5 2.1q1.4.8.7 2.3-1.4 3.4-5.3 2C8.9 18.5 4.2 13.3 3 7.4q-.4-2.3 2.6-3.6Z");
export const PhoneCall = Phone;
const envelope = "M3 7q0-2 2-2h14q2 0 2 2v10q0 2-2 2H5q-2 0-2-2Z";
export const Mail = symbol("m4.5 7 6.3 5q1.2 1 2.4 0l6.3-5", envelope);
export const Send = symbol("m7 16 9-9","m3 10 17-6q1-.3.7.9l-5 16-4.6-6.1L3 11q-.8-.4 0-1Z");
const calendar = "M4 7q0-2 2-2h12q2 0 2 2v11q0 2-2 2H6q-2 0-2-2Z";
export const Calendar = symbol("M8 3v4m8-4v4M4 10h16m-12 4h2m4 0h2",calendar);
export const CalendarClock = symbol("M8 3v4m8-4v4M4 10h16m-7 2v3l2.5 1.3",calendar);
export const CalendarCheck = symbol("M8 3v4m8-4v4M4 10h16m-11 4.5 2 2 4.5-4",calendar);
export const ShieldCheck = symbol("m8 11.5 2.8 3 5.6-5.7","m12 2.8 8 3.4v5.1q0 6.2-8 10-8-3.8-8-10V6.2Z");
export const Lock = symbol("M7.5 10V8a4.5 4.5 0 0 1 9 0v2M12 14v2.5","M4.5 12q0-2 2-2h11q2 0 2 2v6q0 2-2 2h-11q-2 0-2-2Z");
export const LockKeyhole = Lock;
export const Fingerprint = symbol("M4 12a8 8 0 1 1 16 0M7 16q.7-1.7.7-4.1a4.3 4.3 0 0 1 8.6 0q0 4-1.7 7.3m-4.9-.1Q12 16 12 12m6.2 6.2q1.1-1.9 1.5-3.9");
export const MapPin = symbol("M14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z","M12 21S4.5 15 4.5 10a7.5 7.5 0 0 1 15 0c0 5-7.5 11-7.5 11Z");
export const FileText = symbol("M14 3v5h5M8 12h8m-8 4h5","M5 5q0-2 2-2h7l5 5v11q0 2-2 2H7q-2 0-2-2Z");
export const FileCheck2 = symbol("m8 14 2.5 2.5 5-5M14 3v5h5","M5 5q0-2 2-2h7l5 5v11q0 2-2 2H7q-2 0-2-2Z");
export const MessageSquare = symbol("M8 10h8m-8 3.5h5","M3 7q0-3 3-3h12q3 0 3 3v8q0 3-3 3H9l-5 3v-4q-1-1-1-3Z");
export const MessageSquareText = MessageSquare;
export const Workflow = symbol("M6 8v6q0 3 3 3h6m-1-8 4 3.5-4 3.5M7 7l8 4","M8 5.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Zm13 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z");
export const GitBranch = Workflow;
export const AudioLines = symbol("M3 10v4m4-7v10m5-14v18m5-15v12m4-8v4");
export const Mic = symbol("M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3m-4 0h8","M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0Z");
export const Headset = symbol("M4 14v-2a8 8 0 0 1 16 0v4q0 4-5 4m-4 0h4","M4 12h3v6H5q-2 0-2-2v-2q0-2 1-2Zm13 0h3q1 0 1 2v2q0 2-2 2h-2Z");
export const Brain = symbol("M12 5v13m-5-7q3 0 3 3m4 0q0-3 3-3","M12 5q-3-4-6-1-2 2-2 5-4 4 0 7 1 5 5 5 2 0 3-3 3 5 6 1 3-1 2-5 3-4 0-7-1-6-6-4Z");
export const Layers3 = symbol("m3 12 9 5 9-5M3 16l9 5 9-5","M3 7l9-5 9 5-9 5Z");
export const Settings2 = symbol("M3 7h7m4 0h7M3 17h11m4 0h3","M14 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm4 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z");
export const Sparkles = symbol("m18.5 3 .8 2.4 2.5.8-2.5.9-.8 2.4-.8-2.4-2.4-.9 2.4-.8Z","m10 5.5 2.1 5.6 5.4 2.1-5.4 2.1L10 21l-2-5.7-5.5-2.1L8 11Z");
export const Star = symbol("","m12 3 2.8 5.6 6.1 1-4.5 4.3 1 6.2-5.4-2.9-5.4 2.9 1-6.2-4.5-4.3 6.1-1Z");
export const Quote = symbol("","M4 13q0-6 6-8l.6 2.5Q7 9 7 12h3v6H4Zm10 0q0-6 6-8l.6 2.5Q17 9 17 12h3v6h-6Z");
export const TrendingUp = symbol("m3 17 6-6 4 3 8-9m-6 0h6v6");
export const Calculator = symbol("M7.5 8h9M8 12.5h1m5 0h1m-7 4h1m5 0h1","M4.5 5q0-2.5 2.5-2.5h10q2.5 0 2.5 2.5v14q0 2.5-2.5 2.5H7q-2.5 0-2.5-2.5Z");
export const Users = symbol("M2.8 20q.7-6 6.2-6t6.2 6m.5-5q4.6 0 5.4 4.5","M12.5 7.8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Zm6.5 1a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z");
export const Zap = symbol("","m14 2-10 12h7l-1 8 10-13h-7Z");
export const Plug = symbol("M9 3v5m6-5v5m-3 7v5q0 1.5-2 1.5","M6.5 8h11v3a5.5 5.5 0 0 1-11 0Z");
export const Monitor = symbol("M12 17v3m-4 1h8","M3 6q0-2 2-2h14q2 0 2 2v9q0 2-2 2H5q-2 0-2-2Z");
export const Laptop = symbol("M2 19h20l-1.5 1.4h-17Z","M5 6q0-2 2-2h10q2 0 2 2v10H5Z");
export const Search = symbol("m15 15 5.5 5.5","M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Z");
export const FileSearch = symbol("m15 15 4 4M14.6 12a2.6 2.6 0 1 1-5.2 0 2.6 2.6 0 1 1 5.2 0Z","M5 5q0-2 2-2h7l5 5v11q0 2-2 2H7q-2 0-2-2Z");
export const Briefcase = symbol("M8.5 7V5.5q0-1.5 1.5-1.5h4q1.5 0 1.5 1.5V7M3 12q9 5 18 0M10 13v2h4v-2","M3 9q0-2 2-2h14q2 0 2 2v9q0 2-2 2H5q-2 0-2-2Z");
export const BookOpen = symbol("M12 7v13","M12 7q-4-4-10-2v13q6-2 10 2 4-4 10-2V5q-6-2-10 2Z");
export const Banknote = symbol("M14.7 12a2.7 2.7 0 1 1-5.4 0 2.7 2.7 0 1 1 5.4 0ZM5.5 9h.1m12.8 6h.1",envelope);
export const Receipt = symbol("M8 8h8m-8 4h6m-6 4h5","M5 3h14v18l-3-2-4 2-4-2-3 2Z");
export const UserCheck = symbol("M2 20q1-6 7-6 3 0 4.3 1.3m1.3-3 2.5 2.5L22 9","M12.5 7.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0Z");
export const Headphones = Headset;
export const Cpu = symbol("M8 2v3m8-3v3M8 19v3m8-3v3M2 8h3m14 0h3M2 16h3m14 0h3M9 9h6v6H9Z","M5 7q0-2 2-2h10q2 0 2 2v10q0 2-2 2H7q-2 0-2-2Z");
export const Bot = symbol("M8.5 11v2m7-2v2M12 7V4m-2 0h4","M4 10q0-3 3-3h10q3 0 3 3v6q0 3-3 3H7q-3 0-3-3Z");
export const Network = symbol("M12 7v5m-7 3v-3h14v3","M9 3h6v4H9ZM2 16h6v5H2Zm14 0h6v5h-6Z");
export const Server = symbol("M6 8h.1m3.4 0h6M6 16h.1m3.4 0h6","M3 5h18v6H3Zm0 8h18v6H3Z");
export const Database = symbol("M4.5 6q7.5 5 15 0m-15 6q7.5 5 15 0","M4.5 6c0-4 15-4 15 0v12c0 4-15 4-15 0Z");
export const Gauge = symbol("m12 15 4-6M6 14h1m2-5 .5 1m8 4h1","M3 17a9 9 0 1 1 18 0l-2 1H5Z");
export const LineChart = TrendingUp;
export const BarChart3 = symbol("M4 20h16","M5 12h3v5H5Zm6-5h3v10h-3Zm6-4h3v14h-3Z");
export const ClipboardList = symbol("M8 5h8v3H8Zm0 7h8m-8 4h6","M5 6h14v15H5Z");
export const Inbox = symbol("M3 14h5l1.5 3h5l1.5-3h5","M7 4h10l4 10v6H3v-6Z");
export const Mailbox = Inbox;
export const GraduationCap = symbol("M6 13v3q6 5 12 0v-3m3-3v7","M2 10l10-5 10 5-10 5Z");
export const Target = symbol("M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm-4 0 7-7",disc);
export const Scale = symbol("M12 3v16m-5 2h10M4 7l15-2M5 8l-3 6h6Zm13-2-3 6h6Z");
export const Building = symbol("M8 7h2m4 0h2m-8 4h2m4 0h2m-5 9v-5h3v5","M5 3h14v18H5Z");
export const Building2 = Building;
export const Truck = symbol("M8 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm12 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z","M2 6h12v10H2Zm12 3h4l4 4v3h-8Z");
export const HeartPulse = symbol("M4.5 11.5H8l2-3 3 6 2-3h4","M12 20S2.5 14.5 2.5 8.5Q3 1 12 6.5q9-5.5 9.5 2 0 5.5-9.5 11.5Z");
export const Home = symbol("M10 20v-7h4v7","M2 11 12 3l10 8h-3v10H5V11Z");
export const HardHat = symbol("M10 6v6m4-6v6M2 18h20","M4 17q0-10 6-10V5h4v2q6 0 6 10Z");
export const UtensilsCrossed = symbol("M4 3v4q1 4 4 2l12 12M8 3v4M21 3q-8 3-6 8l2 1m4-9-5 8-12 10");
export const ShoppingCart = symbol("M2 4h3l3 11h10M9 19h.4m7.7 0h.4","M6 7h15l-2.5 6H7.5Z");
export const Boxes = symbol("m3 8 9 5 9-5m-9 5v8","m3 8 9-5 9 5v9l-9 5-9-5Z");
export const Globe = symbol("M3 12h18M12 3q-7 9 0 18 7-9 0-18Z",disc);
export const Rocket = symbol("m5 15-2 5 5-2m5-11 3 3","M7 14q3-10 13-11 0 11-10 15Z");
export const Settings = Settings2;
export const AlarmClock = Clock;
export const Layers = Layers3;
export const Stethoscope = symbol("M3 4v4a5 5 0 0 0 10 0V4m-9 0h2m4 0h2m-4 9v3q0 5 5 5t5-5v-2","M21 11a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z");
export const Gavel = symbol("m12 12 8 8M3 20h9","m6 7 5-5 6 6-5 5Z");
export const KeyRound = symbol("m12 12 8 8m-2-2 2-2m-5-1 2-2","M13 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z");
export const EyeOff = symbol("M3 3l18 18M7 7q-3 2-5 5 6 9 14 5m-4-11q5 0 10 6l-3 3m-8-5a3 3 0 0 0 4 4");
