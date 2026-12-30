import { Home, Users, Calendar, BarChart2, Settings } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface NavItem {
  href: string;
  icon: LucideIcon;
  label: string;
}

export const navItems: NavItem[] = [
  { href: "/", icon: Home, label: "Главная" },
  { href: "/students", icon: Users, label: "Ученик" },
  { href: "/calendar", icon: Calendar, label: "Расписание" },
  { href: "/report", icon: BarChart2, label: "Отчёты" },
  { href: "/settings", icon: Settings, label: "Настройки" },
];
