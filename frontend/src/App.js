import React, { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CinemaCursor from "./components/CinemaCursor";
import Home from "./pages/Home";

// Everything except the home page loads on demand
const Library = lazy(() => import("./pages/Library"));
const Experience = lazy(() => import("./pages/Experience"));
const About = lazy(() => import("./pages/About"));
const NotFound = lazy(() => import("./pages/NotFound"));

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return undefined;
    }
    // The target may live on a page that is still loading, so look for it briefly
    let tries = 0;
    let timer;
    const find = () => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      else if (tries++ < 30) timer = setTimeout(find, 50);
    };
    find();
    return () => clearTimeout(timer);
  }, [pathname, hash]);
  return null;
}

function Page({ children }) {
  const { pathname } = useLocation();
  return (
    <div key={pathname} className="page-in">
      {children}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div id="top" />
      <ScrollManager />
      <Header />
      <Page>
        <Suspense fallback={<div className="min-h-screen" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/library" element={<Library />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/about" element={<About />} />
            {/* Old addresses */}
            <Route path="/work/*" element={<Navigate to="/library" replace />} />
            <Route path="/works" element={<Navigate to="/library" replace />} />
            <Route path="/case-study/*" element={<Navigate to="/library" replace />} />
            <Route path="/services" element={<Navigate to="/about" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </Suspense>
      </Page>
      <CinemaCursor />
    </BrowserRouter>
  );
}
