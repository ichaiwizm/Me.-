import { useState, useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Toaster } from "sonner";
import { HomePage, ProjectsPage, SkillsPage, AboutPage, ContactPage, CaseStudyPage } from "@/components/pages";
import type { PageId } from "@/lib/commands/types";

const pageTransition = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35 } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.2 } },
};

function App() {
  const [currentPage, setCurrentPage] = useState<PageId>("accueil");

  const navigateTo = useCallback((page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const openCaseStudy = useCallback((projectId: string) => {
    navigateTo(`case-study-${projectId}` as PageId);
  }, [navigateTo]);

  useEffect(() => {
    const handler = (e: any) => {
      const page = e?.detail?.page as PageId | undefined;
      if (page) navigateTo(page);
    };
    window.addEventListener("app:navigate", handler);
    return () => window.removeEventListener("app:navigate", handler);
  }, [navigateTo]);

  const renderPage = () => {
    // Case study pages
    if (currentPage.startsWith("case-study-")) {
      const projectId = currentPage.replace("case-study-", "");
      return (
        <CaseStudyPage
          projectId={projectId}
          onBack={() => navigateTo("projets")}
        />
      );
    }

    const pages: Record<string, React.ReactNode> = {
      accueil: <HomePage />,
      projets: <ProjectsPage onCaseStudy={openCaseStudy} />,
      competences: <SkillsPage />,
      "a-propos": <AboutPage />,
      contact: <ContactPage />,
    };

    return pages[currentPage] || <HomePage />;
  };

  // Determine which nav item is active (case studies count as "projets")
  const activeNav = currentPage.startsWith("case-study-") ? "projets" : currentPage;

  return (
    <div className="min-h-screen bg-surface text-ink">
      <Header
        currentPage={activeNav as PageId}
        onNavigate={navigateTo}
      />

      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            variants={pageTransition}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6 md:px-12 lg:px-24">
        <div className="max-w-4xl flex items-center justify-between text-xs text-ink-faint">
          <span>Ichai Wizman — {new Date().getFullYear()}</span>
          <span>Available for opportunities</span>
        </div>
      </footer>

      <Toaster position="top-right" />
    </div>
  );
}

export default App;
