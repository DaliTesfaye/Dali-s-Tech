
"use client";

import { useMemo, useState } from "react";
import { ExternalLink } from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiExpress,
  SiGithub,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiTypescript,
  SiDocker,
  SiPostgresql,
  SiRedux,
  SiStripe,
  SiSocketdotio,
  SiFirebase,
  SiWebrtc,
} from "react-icons/si";
import { TbDatabase } from "react-icons/tb";
import { projects } from "@/data/projects";

const skillIconMap: Record<
  string,
  { Icon: IconType; colorClass: string }
> = {
  React: { Icon: SiReact, colorClass: "text-[#4D96FF]" },
  "React.js": { Icon: SiReact, colorClass: "text-[#4D96FF]" },
  "Next.js": { Icon: SiNextdotjs, colorClass: "text-current" },
  JavaScript: { Icon: SiJavascript, colorClass: "text-[#FFDE4D]" },
  TypeScript: { Icon: SiTypescript, colorClass: "text-[#4D96FF]" },
  "Node.js": { Icon: SiNodedotjs, colorClass: "text-green-500" },
  Express: { Icon: SiExpress, colorClass: "text-current" },
  MongoDB: { Icon: SiMongodb, colorClass: "text-green-600" },
  SQL: { Icon: TbDatabase, colorClass: "text-purple-400" },
  IndexedDB: { Icon: TbDatabase, colorClass: "text-purple-400" },
  PostgreSQL: { Icon: SiPostgresql, colorClass: "text-blue-600" },
  Git: { Icon: SiGithub, colorClass: "text-current" },
  GitHub: { Icon: SiGithub, colorClass: "text-current" },
  Python: { Icon: SiPython, colorClass: "text-[#FFDE4D]" },
  Docker: { Icon: SiDocker, colorClass: "text-blue-400" },
  Redux: { Icon: SiRedux, colorClass: "text-purple-500" },
  "Stripe API": { Icon: SiStripe, colorClass: "text-blue-600" },
  "Socket.io": { Icon: SiSocketdotio, colorClass: "text-current" },
  Firebase: { Icon: SiFirebase, colorClass: "text-amber-500" },
  "Tailwind CSS": { Icon: SiReact, colorClass: "text-cyan-400" },
  WebRTC: { Icon: SiWebrtc, colorClass: "text-orange-400" },
};

const categoryFilters = [
  "All",
  "Web Apps",
  "Mobile",
  "SaaS",
  "AI Agents",
  "Games",
] as const;

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredProjects = useMemo(
    () =>
      selectedCategory === "All"
        ? projects
        : projects.filter(
            (project) => project.category === selectedCategory
          ),
    [selectedCategory]
  );

  return (
    <section
      id="projects"
      className="relative isolate overflow-hidden border-y border-white/5 bg-[#0D0815] px-5 py-24 font-mono text-white md:px-10"
    >
      {/* Subtle purple atmosphere */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: `
            radial-gradient(ellipse at 15% 20%, rgba(27, 0, 121, 0.30), transparent 45%),
            radial-gradient(ellipse at 85% 75%, rgba(232, 11, 255, 0.08), transparent 40%)
          `,
        }}
      />

      {/* Pixel decorations */}
      <div className="pointer-events-none absolute left-[8%] top-20 h-3 w-3 bg-[#E80BFF]/30" />
      <div className="pointer-events-none absolute right-[12%] top-40 h-5 w-5 bg-[#1b0079]/70" />
      <div className="pointer-events-none absolute bottom-24 left-[18%] h-4 w-4 bg-[#E80BFF]/20" />
      <div className="pointer-events-none absolute bottom-32 right-[8%] h-2 w-2 bg-[#E80BFF]/40" />

      <div className="relative mx-auto max-w-7xl">
        {/* Header Block */}
        <div className="mb-16 max-w-2xl">
          <div className="mb-4 inline-block border-2 border-foreground bg-[#FF6B6B] px-3 py-1 text-xs font-black uppercase tracking-widest text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            DEPLOYED_LOGIC.EXE
          </div>

          <h2 className="mb-4 text-4xl font-black uppercase tracking-tight text-white md:text-5xl">
            Featured Projects<span className="text-[#E80BFF]">.</span>
          </h2>

          <p className="text-sm font-bold leading-relaxed text-gray-400">
            A selection of websites, applications and digital tools I've
            built, combining thoughtful design with practical functionality
            to solve real-world problems.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-10 flex flex-wrap items-center gap-3">
          <span className="text-[11px] font-black uppercase tracking-widest text-gray-400">
            Filter by category:
          </span>

          {categoryFilters.map((category) => {
            const active = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`h-9 border-2 border-white/20 px-4 text-[11px] font-black uppercase tracking-wider transition-all duration-75 ${
                  active
                    ? "border-[#E80BFF] bg-[#E80BFF] text-black shadow-[2px_2px_0px_0px_#1b0079]"
                    : "bg-[#100b20] text-gray-300 shadow-[2px_2px_0px_0px_#1b0079] hover:border-[#E80BFF]/70 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Retro Card Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <div key={project.id} className="group relative">
              {/* Back Accent Card */}
              <div className="absolute inset-0 translate-x-2 translate-y-2 border-2 border-[#E80BFF]/50 bg-[#1b0079] transition-transform duration-75 group-hover:translate-x-3 group-hover:translate-y-3" />

              {/* Main Project Card */}
              <div className="relative flex h-full flex-col overflow-hidden border border-white/15 bg-[#100b20] transition-transform duration-75 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
                {/* Project Image */}
                <div className="relative h-52 overflow-hidden border-b border-white/15 bg-[#0D0815]">
                  <img
                    src={project.image}
                    alt={`${project.title} project preview`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-[radial-gradient(rgba(0,0,0,0.15)_1.5px,transparent_1.5px)] bg-[size:6px_6px] opacity-0 transition-opacity duration-150 group-hover:opacity-100" />
                </div>

                {/* Project Details */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="mb-3">
                      <span className="inline-block border border-[#4D96FF]/60 bg-[#1b0079]/50 px-2 py-1 text-[10px] font-black uppercase tracking-wider text-[#8CBFFF]">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mb-2 text-lg font-black uppercase tracking-wide text-white">
                      {project.title}
                    </h3>

                    <p className="mb-6 text-xs font-medium leading-relaxed text-gray-400">
                      {project.description}
                    </p>
                  </div>

                  {/* Technology Icons */}
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                      {project.skills.map((skill) => {
                        const skillInfo = skillIconMap[skill];

                        if (!skillInfo) return null;

                        const { Icon, colorClass } = skillInfo;

                        return (
                          <div
                            key={skill}
                            title={skill}
                            aria-label={skill}
                            className="border border-white/15 bg-[#0D0815] p-1.5 shadow-[1.5px_1.5px_0px_0px_#1b0079] transition-transform hover:scale-105"
                          >
                            <Icon className={`h-4 w-4 ${colorClass}`} />
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Project Links */}
                  <div className="flex gap-3 border-t border-dashed border-white/15 pt-4">
                    {project.liveDemo && (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-10 flex-1 items-center justify-center gap-2 border border-[#E80BFF]/60 bg-[#E80BFF] text-xs font-black uppercase tracking-wider text-black shadow-[3px_3px_0px_0px_#1b0079] transition-all duration-75 hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_#1b0079] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    )}

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-10 flex-1 items-center justify-center gap-2 border border-white/20 bg-[#0D0815] text-xs font-black uppercase tracking-wider text-white shadow-[3px_3px_0px_0px_#1b0079] transition-all duration-75 hover:translate-x-[1px] hover:translate-y-[1px] hover:border-[#E80BFF] hover:shadow-[2px_2px_0px_0px_#1b0079] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
                      >
                        <SiGithub className="h-3.5 w-3.5" />
                        Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="border border-dashed border-white/20 py-12 text-center">
            <p className="text-sm font-bold uppercase text-gray-400">
              No projects found in this category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
