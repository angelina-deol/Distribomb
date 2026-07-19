import { Link } from "react-router-dom";
import { Settings } from "lucide-react";
import { sprites } from "@/shared/constants/sprites";

interface TopNavProps {
  /** Optional label for the current screen, shown centered on larger viewports. */
  current?: string;
}

/**
 * Global top navigation bar. Renders the Distribomb logo (links home),
 * an optional current-screen label, and a settings affordance.
 *
 * Pure presentation — owns no simulation or lesson state.
 */
export function TopNav({ current }: TopNavProps) {
  return (
    <header className="relative z-10 flex items-center justify-between px-6 py-5 md:px-10">
      <Link to="/" className="flex items-center gap-2">
        <img src={sprites.bomb} alt="" className="anim-bomb h-9 w-9" />
        <span className="text-xl font-bold tracking-tight">
          Distri<span className="text-primary">bomb</span>
        </span>
      </Link>

      {current && (
        <span className="hidden rounded-full bg-card px-4 py-1.5 text-sm font-medium shadow-sm md:inline-block">
          {current}
        </span>
      )}

      <button
        type="button"
        aria-label="Settings"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-card text-muted-foreground shadow-sm transition-transform hover:scale-105 hover:text-foreground"
      >
        <Settings className="h-5 w-5" />
      </button>
    </header>
  );
}
