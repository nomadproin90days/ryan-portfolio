import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router";
import { AnimatePresence, MotionConfig } from "motion/react";
import Home from "./pages/Home";
import About from "./pages/About";
import Content from "./pages/Content";
import DigitalNomads from "./pages/DigitalNomads";
import ContractorsPage from "./pages/CaseStudies/Contractors";
import HealthcarePage from "./pages/CaseStudies/Healthcare";
import CsmOperationsPage from "./pages/CaseStudies/CsmOperations";
import ClarityPage from "./pages/CaseStudies/Clarity";
import HirePage from "./pages/Hire";
import Contact from "./pages/Contact";
import Transcriber from "./pages/Transcriber";
import InstagramTranscriber from "./pages/InstagramTranscriber";
import TikTokTranscriber from "./pages/TikTokTranscriber";
import YouTubeTranscriber from "./pages/YouTubeTranscriber";
import April2026Performance from "./pages/Blog/April2026Performance";
import Journey from "./pages/Journey";
import Layout from "./components/Layout";

export function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/content" element={<Content />} />
          <Route path="/digital-nomads" element={<DigitalNomads />} />
          <Route path="/case-studies/contractors" element={<ContractorsPage />} />
          <Route path="/case-studies/healthcare" element={<HealthcarePage />} />
          <Route path="/case-studies/csm-operations" element={<CsmOperationsPage />} />
          <Route path="/case-studies/clarity" element={<ClarityPage />} />
          <Route path="/hire" element={<HirePage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/transcriber" element={<Transcriber />} />
          <Route path="/instagram-transcript" element={<InstagramTranscriber />} />
          <Route path="/tiktok-transcript" element={<TikTokTranscriber />} />
          <Route path="/youtube-transcript" element={<YouTubeTranscriber />} />
          <Route path="/blog/april-2026-performance" element={<April2026Performance />} />
          <Route path="/journey" element={<Journey />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <AnimatedRoutes />
      </Router>
    </MotionConfig>
  );
}

export default App;
