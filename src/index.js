import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "@fontsource/ibm-plex-sans/400";
import "@fontsource/ibm-plex-sans/600";
import "@fontsource/ibm-plex-mono/400";
import "@fontsource/ibm-plex-mono/500";
import "./index.css";
import Shell from "./components/Shell";
import App from "./components/App";
import ProjectPage from "./components/pages/ProjectPage";
import ArticlePage from "./components/pages/ArticlePage";

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);
root.render(
  <BrowserRouter>
    <Routes>
      <Route element={<Shell />}>
        <Route path="/" element={<App />} />
        <Route path="/projects/:id" element={<ProjectPage />} />
        <Route path="/writing/:id" element={<ArticlePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  </BrowserRouter>
);
