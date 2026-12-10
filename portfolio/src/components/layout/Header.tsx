import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import type { PageId } from "@/lib/commands/types";

type HeaderProps = {
  currentPage?: PageId;
  onNavigate?: (page: PageId) => void;
};

export function Header({ currentPage = "accueil", onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: PageId; label: string }[] = [
    { id: "projets", label: "Work" },
    { id: "competences", label: "Skills" },
    { id: "a-propos", label: "Experience" },
    { id: "contact", label: "Contact" },
  ];

  const handleNav = (page: PageId) => {
    onNavigate?.(page);
    setMobileOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 py-4 bg-surface/90 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button
              onClick={() => handleNav("accueil")}
              className="text-base font-semibold text-ink hover:text-ink-muted transition-colors tracking-tight"
            >
              Ichai Wizman
            </button>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`text-sm font-medium transition-colors ${
                    currentPage === item.id
                      ? "text-ink"
                      : "text-ink-faint hover:text-ink-muted"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Mobile burger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-ink-muted"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-surface pt-20 px-6 md:hidden"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <nav className="flex flex-col gap-1">
              {[{ id: "accueil" as PageId, label: "Home" }, ...navItems].map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`text-left py-3 px-4 rounded-lg text-lg font-medium transition-colors ${
                    currentPage === item.id
                      ? "text-ink bg-surface-alt"
                      : "text-ink-muted hover:text-ink hover:bg-surface-alt"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
