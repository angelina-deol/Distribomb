import { Route, Routes } from "react-router-dom";
import { HomePage } from "@/app/HomePage";

/**
 * Root of the application. Phase 1 only wires up the home screen —
 * `/lessons` and beyond are added in later phases.
 */
export function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
    </Routes>
  );
}
