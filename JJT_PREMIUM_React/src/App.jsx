import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import TrialModal from "./components/TrialModal";
import Home from "./pages/Home";
import Programs from "./pages/Programs";

export default function App() {
  const [page, setPage] = useState(() => window.location.hash === "#programs" ? "programs" : "home");
  const [trialOpen, setTrialOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => setPage(window.location.hash === "#programs" ? "programs" : "home");
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  function navigate(nextPage) {
    setPage(nextPage);
    window.location.hash = nextPage === "programs" ? "programs" : "home";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="app-shell">
      <Header page={page} onNavigate={navigate} onOpenTrial={() => setTrialOpen(true)} />
      {page === "home"
        ? <Home onNavigate={navigate} onOpenTrial={() => setTrialOpen(true)} />
        : <Programs onOpenTrial={() => setTrialOpen(true)} />}
      <Footer />
      <TrialModal open={trialOpen} onClose={() => setTrialOpen(false)} />
    </div>
  );
}