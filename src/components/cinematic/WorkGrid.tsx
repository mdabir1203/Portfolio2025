import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Factory,
  Store,
  Wifi,
} from "lucide-react";
import {
  BUYER_PERSONAS,
  WORK_CATEGORIES,
  WORK_PROJECTS,
  type BuyerPersona,
  type WorkCategory,
  type WorkProject,
} from "@/data/workProjects";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

type CategoryFilter = (typeof WORK_CATEGORIES)[number];
type StorefrontMode = "standard" | "weekend" | "arabic";

export function WorkGrid() {
  const [category, setCategory] = useState<CategoryFilter>("All projects");
  const [persona, setPersona] = useState<BuyerPersona | null>(null);
  const [selectedProject, setSelectedProject] = useState<WorkProject | null>(null);
  const activePersona = BUYER_PERSONAS.find((item) => item.id === persona);
  const projects = WORK_PROJECTS.filter(
    (project) => category === "All projects" || project.category === category,
  );

  return (
    <section id="work" className="cin-work py-20 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-6 md:mb-12">
          <div>
            <div className="cin-section-eyebrow">// Selected Work</div>
            <h2 className="cin-section-title mt-3 text-4xl md:text-6xl">
              The work,
              <br />
              <em>not the wrapping.</em>
            </h2>
          </div>
          <div className="cin-section-eyebrow text-right">
            <div>2022 — 2026</div>
            <div className="mt-1">{WORK_PROJECTS.length} selected projects</div>
          </div>
        </div>

        <div className="mb-8 space-y-5">
          <div>
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
              Filter by work
            </p>
            <div className="flex flex-wrap gap-2" aria-label="Filter projects by category">
              {WORK_CATEGORIES.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                  className="work-filter"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
              Find work for your team
            </p>
            <div className="flex flex-wrap gap-2" aria-label="Highlight work by buyer persona">
              {BUYER_PERSONAS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={persona === item.id}
                  onClick={() => setPersona(persona === item.id ? null : item.id)}
                  className="work-persona"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {activePersona && (
            <div className="work-relevance" role="status">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[color:var(--accent-teal)]">
                Practical relevance
              </span>
              <p>{activePersona.relevance}</p>
              <button
                type="button"
                className="work-clear"
                onClick={() => setPersona(null)}
                aria-label="Clear selected buyer persona"
              >
                Clear
              </button>
            </div>
          )}
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {projects.length} projects
          {activePersona ? ` relevant to ${activePersona.label}` : ""}.
        </p>

        <div className="work-project-grid">
          {projects.map((project, index) => (
            <WorkCard
              key={project.id}
              project={project}
              index={index}
              highlighted={Boolean(persona && project.personas.includes(persona))}
              dimmed={Boolean(persona && !project.personas.includes(persona))}
              onOpen={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      <Sheet
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        <SheetContent className="work-drawer w-full max-w-xl overflow-y-auto border-l border-white/10 bg-[#080b0f] p-0 text-white sm:max-w-xl">
          {selectedProject && <CaseStudyDrawer project={selectedProject} />}
        </SheetContent>
      </Sheet>
    </section>
  );
}

function WorkCard({
  project,
  index,
  highlighted,
  dimmed,
  onOpen,
}: {
  project: WorkProject;
  index: number;
  highlighted: boolean;
  dimmed: boolean;
  onOpen: () => void;
}) {
  function trackPointer(event: React.PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--spot-x",
      `${event.clientX - bounds.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--spot-y",
      `${event.clientY - bounds.top}px`,
    );
  }

  return (
    <article
      className="work-card"
      data-highlighted={highlighted || undefined}
      data-dimmed={dimmed || undefined}
      onPointerMove={trackPointer}
    >
      <header className="work-card-header">
        <span className="work-category-tag">{project.category}</span>
        <span className="work-card-header-end">
          {highlighted && (
            <span className="work-match-badge">
              <Check aria-hidden="true" size={12} />
              Relevant
            </span>
          )}
          <span className="work-card-index">{String(index + 1).padStart(2, "0")}</span>
        </span>
      </header>

      <div className="work-card-stage">
        <ProjectStage project={project} />
      </div>

      <footer className="work-card-dock">
        <div className="work-card-heading">
          <div className="min-w-0">
            <h3>{project.title}</h3>
            <p>{project.subtitle}</p>
          </div>
          <button
            type="button"
            className="work-detail-button"
            aria-label={`Open ${project.title} case study`}
            onClick={onOpen}
          >
            <ArrowUpRight aria-hidden="true" size={18} />
          </button>
        </div>

        <div className="work-card-result">
          <strong>{project.result}</strong>
          <span>{project.resultDetail}</span>
        </div>
        <div className="work-card-meta">
          <span>{project.period}</span>
          <span>{project.stack.slice(0, 2).join(" · ")}</span>
        </div>
      </footer>
    </article>
  );
}

function ProjectStage({ project }: { project: WorkProject }) {
  if (project.demo === "wavelink") return <WavelinkDemo />;
  if (project.demo === "abayatrack") return <AbayaTrackDemo />;
  if (project.demo === "smartswap") return <SmartSwapDemo />;

  return (
    <div className="work-image-stage">
      <img src={project.image} alt="" loading="lazy" decoding="async" />
      <div className="work-image-caption">
        <span className="work-live-dot" aria-hidden="true" />
        <span>{project.period}</span>
      </div>
    </div>
  );
}

function WavelinkDemo() {
  const [tapped, setTapped] = useState(false);

  return (
    <div className="work-demo work-wavelink">
      <div className="work-demo-kicker">
        <Wifi aria-hidden="true" size={15} />
        <span>NFC tap simulator</span>
      </div>
      <div className="work-nfc-card">
        <span className="work-nfc-mark">W</span>
        <div>
          <strong>{tapped ? "Contact shared" : "Tap to connect"}</strong>
          <span>{tapped ? "Demo interaction complete" : "Wavelink digital card"}</span>
        </div>
        {tapped && <Check aria-label="Contact shared in demo" size={17} />}
      </div>
      <button
        type="button"
        className="work-demo-action"
        aria-pressed={tapped}
        onClick={() => setTapped((value) => !value)}
      >
        {tapped ? "Reset tap demo" : "Simulate NFC tap"}
      </button>
      <span className="work-demo-note">Simulation · no contact data is sent</span>
    </div>
  );
}

function AbayaTrackDemo() {
  const [mode, setMode] = useState<"delivery" | "floor">("delivery");
  const [units, setUnits] = useState(0);

  return (
    <div className="work-demo work-abaya">
      <div className="work-demo-switch" aria-label="AbaYa-Track demo view">
        <button
          type="button"
          aria-pressed={mode === "delivery"}
          onClick={() => setMode("delivery")}
        >
          Delivery view
        </button>
        <button
          type="button"
          aria-pressed={mode === "floor"}
          onClick={() => setMode("floor")}
        >
          Floor tap demo
        </button>
      </div>

      {mode === "delivery" ? (
        <div className="work-route-view">
          <div className="work-route-total">
            <span>Backlog surfaced · 30 days</span>
            <strong>AED 111,246</strong>
          </div>
          <div className="work-route-line" aria-label="Illustrative production delivery route">
            {["Cut", "Stitch", "Finish", "Dispatch"].map((stage, index) => (
              <span key={stage} data-active={index === 2 || undefined}>
                <i aria-hidden="true" />
                {stage}
              </span>
            ))}
          </div>
          <span className="work-demo-note">Illustrative workflow · reported case result</span>
        </div>
      ) : (
        <div className="work-floor-view">
          <div className="work-floor-label">
            <Factory aria-hidden="true" size={16} />
            Sample floor event
          </div>
          <div className="work-floor-grid" aria-hidden="true">
            {Array.from({ length: 12 }, (_, index) => (
              <span key={index} data-active={index < units || undefined} />
            ))}
          </div>
          <div className="work-floor-controls">
            <span aria-live="polite">{units} sample {units === 1 ? "unit" : "units"} logged</span>
            <button
              type="button"
              className="work-demo-action"
              onClick={() => setUnits((value) => (value + 1) % 13)}
            >
              Log sample unit
            </button>
          </div>
          <span className="work-demo-note">Local demo counter · not live factory data</span>
        </div>
      )}
    </div>
  );
}

function SmartSwapDemo() {
  const [mode, setMode] = useState<StorefrontMode>("standard");
  const isArabic = mode === "arabic";

  return (
    <div className="work-demo work-smartswap">
      <div className="work-demo-kicker">
        <Store aria-hidden="true" size={15} />
        <span>Storefront preview</span>
      </div>
      <div className="work-store-modes" aria-label="Choose storefront preview">
        <button type="button" aria-pressed={mode === "standard"} onClick={() => setMode("standard")}>
          Standard
        </button>
        <button type="button" aria-pressed={mode === "weekend"} onClick={() => setMode("weekend")}>
          Dubai weekend
        </button>
        <button type="button" aria-pressed={isArabic} onClick={() => setMode("arabic")}>
          العربية
        </button>
      </div>
      <div className="work-store-preview" dir={isArabic ? "rtl" : "ltr"}>
        <span className="work-store-brand">{isArabic ? "دار · دبي" : "FORM / DUBAI"}</span>
        <strong>
          {mode === "arabic"
            ? "مصمم ليومك"
            : mode === "weekend"
              ? "Your Dubai weekend edit."
              : "Objects for everyday."}
        </strong>
        <span>
          {mode === "arabic"
            ? "اكتشف المجموعة الجديدة"
            : mode === "weekend"
              ? "A local preview tailored for the weekend."
              : "A considered collection, made to last."}
        </span>
        <span className="work-store-cta">
          {isArabic ? "اكتشف المجموعة" : "Explore the edit"}
          <ArrowUpRight aria-hidden="true" size={13} />
        </span>
      </div>
      <span className="work-demo-note">Illustrative personalization · no offer is live</span>
    </div>
  );
}

function CaseStudyDrawer({ project }: { project: WorkProject }) {
  return (
    <div className="work-drawer-inner">
      <SheetHeader className="work-drawer-header">
        <span className="work-category-tag">{project.category}</span>
        <SheetTitle className="work-drawer-title">{project.title}</SheetTitle>
        <SheetDescription className="work-drawer-subtitle">
          {project.subtitle} · {project.period}
        </SheetDescription>
      </SheetHeader>

      <div className="work-drawer-result">
        <strong>{project.result}</strong>
        <span>{project.resultDetail}</span>
      </div>

      <DrawerSection title="Operational problem">{project.problem}</DrawerSection>
      <DrawerSection title="Engineered system">{project.system}</DrawerSection>
      <DrawerSection title="Practical GCC impact">{project.gccImpact}</DrawerSection>

      <div className="work-drawer-stack">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
          Tools & approach
        </span>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span className="work-stack-chip" key={item}>
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="work-drawer-actions">
        <a
          className="work-drawer-cta"
          href="/connect?code=intro&ref=work"
        >
          Book a Dubai Architecture Call
          <ArrowUpRight aria-hidden="true" size={16} />
        </a>
        {project.href && (
          <a
            className="work-drawer-link"
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit project
            <ArrowUpRight aria-hidden="true" size={15} />
          </a>
        )}
      </div>
    </div>
  );
}

function DrawerSection({ title, children }: { title: string; children: string }) {
  return (
    <section className="work-drawer-section">
      <h3>{title}</h3>
      <p>{children}</p>
    </section>
  );
}
