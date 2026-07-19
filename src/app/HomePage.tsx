import { Link } from "react-router-dom";
import { TopNav } from "@/components/layout/TopNav";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { sprites } from "@/shared/constants/sprites";

const CONCEPT_PREVIEWS = [
  { label: "Server Authority", className: "text-primary" },
  { label: "State Sync", className: "text-[color:var(--grass-deep)]" },
  { label: "Latency", className: "text-[color:var(--gold)]" },
  { label: "Prediction", className: "text-secondary-foreground" },
];

/**
 * Landing page. Introduces the product and routes into lesson selection.
 * No gameplay or lesson logic lives here — purely presentational, per
 * Phase 1 scope.
 */
export function HomePage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 55% at 50% 40%, oklch(0.96 0.03 90) 0%, oklch(0.9 0.08 130) 55%, oklch(0.78 0.13 140) 100%)",
          }}
        />
        {/* Scattered floating props */}
        <img src={sprites.bush} alt="" className="anim-sway absolute left-[5%] top-[24%] w-24 opacity-90 drop-shadow-lg" />
        <img src={sprites.flower} alt="" className="anim-sway absolute right-[8%] top-[30%] w-20 opacity-90 drop-shadow-lg" />
        <img src={sprites.crate} alt="" className="absolute left-[12%] bottom-[18%] w-24 opacity-90 drop-shadow-lg" />
        <img src={sprites.stone} alt="" className="absolute right-[14%] bottom-[22%] w-24 opacity-90 drop-shadow-lg" />
        <img src={sprites.star} alt="" className="anim-float absolute right-[28%] top-[16%] w-14" />
        <img src={sprites.bomb} alt="" className="anim-bomb absolute left-[24%] bottom-[10%] w-14" />
        <img
          src={sprites.bomb}
          alt=""
          className="anim-bomb absolute right-[22%] bottom-[14%] w-12"
          style={{ animationDelay: "0.6s" }}
        />
      </div>

      <TopNav />

      <main className="relative z-10 mx-auto flex min-h-[calc(100vh-88px)] max-w-4xl flex-col items-center justify-center px-6 pb-24 text-center">
        <div className="anim-fade-up flex items-center gap-4 rounded-full bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary shadow-sm backdrop-blur">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[color:var(--gold)] animate-pulse" />
          Interactive systems playground
        </div>

        <div className="anim-fade-up mt-6 flex items-end justify-center gap-3">
          <img src={sprites.player} alt="" className="anim-breathe h-24 w-24 drop-shadow-xl" />
          <h1 className="text-6xl font-bold tracking-tight md:text-7xl">
            Distri<span className="text-primary">bomb</span>
          </h1>
          <img src={sprites.robot} alt="" className="anim-float h-24 w-24 drop-shadow-xl" />
        </div>

        <p className="anim-fade-up mt-4 text-lg text-muted-foreground md:text-xl" style={{ animationDelay: "80ms" }}>
          Learn distributed systems through play.
        </p>
        <p
          className="anim-fade-up mt-2 max-w-2xl text-sm text-muted-foreground/90 md:text-base"
          style={{ animationDelay: "160ms" }}
        >
          Explore server authority, state sync, latency and prediction through interactive
          simulations. The arena is the medium — the lesson is the point.
        </p>

        <div
          className="anim-fade-up mt-10 flex flex-wrap items-center justify-center gap-3"
          style={{ animationDelay: "240ms" }}
        >
          <Link to="/lessons">
            <Button variant="primary" className="text-base">
              Start Learning
            </Button>
          </Link>
          <Button variant="secondary" className="text-base" disabled>
            Continue
          </Button>
          <Button variant="tertiary" className="text-base">
            About
          </Button>
        </div>

        <div
          className="anim-fade-up mt-14 grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4"
          style={{ animationDelay: "320ms" }}
        >
          {CONCEPT_PREVIEWS.map((concept) => (
            <Card key={concept.label} className="px-3 py-2 text-xs font-semibold">
              <span className={concept.className}>{concept.label}</span>
            </Card>
          ))}
        </div>
      </main>

      <div className="pointer-events-none absolute bottom-3 right-4 z-10 text-xs text-muted-foreground/70">
        v0.1.0 · MVP
      </div>
    </div>
  );
}
