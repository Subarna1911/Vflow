import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, CalendarHeart, Activity, Lightbulb, BarChart3, BookOpen } from "lucide-react";
import { motion } from "motion/react";
import logo from '../assets/vLogo.png';
import Container from '../components/Container';
import Button from '../components/Button';

const navItems = [
  { to: "/", icon: Home, label: "Home" },
  { to: "/cycle", icon: CalendarHeart, label: "Cycle" },
  { to: "/symptoms", icon: Activity, label: "Symptoms" },
  { to: "/tips", icon: Lightbulb, label: "Tips" },
  { to: "/history", icon: BarChart3, label: "History" },
  { to: "/notes", icon: BookOpen, label: "Notes" },
];

export default function Header() {
  const location = useLocation();

  return (
    <header className="w-full fixed top-0 z-50 bg-mainbg/90 backdrop-blur-md border-b border-gray-200">
      <Container>
        <div className="flex justify-between items-center gap-5 px-4 py-2">
          {/* Left: Logo */}
          <div className="flex-shrink-0">
            <img src={logo} alt="site-logo" className="w-24 h-24 object-contain" />
          </div>

          {/* Center: Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map(({ to, icon: Icon, label }) => {
              const isActive = location.pathname === to;
              return (
                <NavLink
                  key={to}
                  to={to}
                  className="flex flex-col items-center gap-1 relative px-2 py-1"
                >
                  <Icon
                    size={22}
                    className={isActive ? "text-primary" : "text-black/60 hover:text-primary transition-colors"}
                  />
                  <span
                    className={`text-[11px] font-body ${
                      isActive ? "text-primary font-semibold" : "text-black/60"
                    }`}
                  >
                    {label}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator-header"
                      className="absolute -bottom-2 w-8 h-1 rounded-full bg-primary"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Right: Existing Button */}
          <div className="flex-shrink-0 hidden sm:block">
            <Button text="join waiting list" className="bg-secondary text-white" />
          </div>
        </div>
      </Container>
    </header>
  );
}