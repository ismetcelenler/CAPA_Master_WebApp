import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import CAPALogo from "./CAPALogo";
import {
  Home,
  DoorOpen,
  GraduationCap,
  Brain,
  Calendar,
  HandHeart,
  Presentation,
  Award,
  TrendingUp,
  PieChart,
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/access-admission", label: "Access and Admission", icon: DoorOpen },
  { href: "/labour-profiles", label: "Labour Profiles", icon: GraduationCap },
  { href: "/what-you-learn", label: "What do You Learn?", icon: Brain },
  { href: "/study-plan", label: "Study Plan", icon: Calendar },
  { href: "/student-support", label: "Student Support", icon: HandHeart },
  { href: "/teaching-staff", label: "Teaching Staff", icon: Presentation },
  { href: "/quality", label: "Quality", icon: Award },
  { href: "/surveys-results", label: "Surveys and Results", icon: TrendingUp },
  { href: "/graphic-information", label: "Graphic Information", icon: PieChart },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [location] = useLocation();

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 h-full w-80 bg-sidebar border-r border-sidebar-border z-40 transform transition-transform duration-300 ease-in-out overflow-y-auto",
        isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}
    >
      {/* CAPA Logo Header */}
      <div className="p-6 border-b border-sidebar-border">
        <CAPALogo />
        <h2 className="text-sm font-semibold text-sidebar-foreground leading-tight mt-4">
          Master's Degree in Physics of the Universe
        </h2>
      </div>

      {/* Navigation Menu */}
      <nav className="p-4">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href;
            
            return (
              <li key={item.href}>
                <Link href={item.href}>
                  <button
                    className={cn(
                      "nav-item w-full text-left px-4 py-3 rounded-lg transition-colors duration-200 flex items-center space-x-3",
                      isActive
                        ? "active bg-sidebar-primary text-sidebar-primary-foreground"
                        : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    )}
                    onClick={onClose}
                    data-testid={`nav-${item.href.slice(1) || 'home'}`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Contact Info */}
      <div className="p-4 mt-auto border-t border-sidebar-border">
        <h3 className="font-semibold text-sm text-sidebar-foreground mb-2">Contact</h3>
        <p className="text-xs text-muted-foreground mb-1">Faculty of Sciences</p>
        <p className="text-xs text-muted-foreground mb-1">Pedro Cerbuna nº 12, Zaragoza</p>
        <p className="text-xs text-muted-foreground">Tel: 976761294</p>
        <p className="text-xs text-muted-foreground mt-2">
          Coordinator: <a href="mailto:luzon@unizar.es" className="text-primary hover:underline">Gloria Luzón Marco</a>
        </p>
      </div>
    </aside>
  );
}
