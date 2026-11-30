import { useState } from 'react';
import { ArrowRight, Quote, X } from 'lucide-react';
import {
  PROJECTS,
  ProjectItem,
  TESTIMONIALS,
} from '../data/freightbrokerData';

interface ProjectsAndTestimonialsProps {
  onPrefillCallback: (prefill: { service?: string; message?: string }) => void;
}

export default function ProjectsAndTestimonials({
  onPrefillCallback,
}: ProjectsAndTestimonialsProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleInquireProject = (project: ProjectItem) => {
    setSelectedProject(null);
    onPrefillCallback({
      message: `Hello Freightbroker team, I am interested in logistics similar to your ${project.title} project.`,
    });
  };

  return (
    <>
      {/* SECTION 8: Projects / Completed Work */}
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="bg-[#F8FAFC] py-20 lg:py-28 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-widest uppercase text-[#2563EB] mb-3">
                Our Projects
              </p>
              <h2
                id="projects-heading"
                className="text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-slate-900"
              >
                What We Have{' '}
                <span className="bg-gradient-to-r from-[#2563EB] to-[#F59E0B] bg-clip-text text-transparent">
                  Done!
                </span>
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Dedicated forwarding, port-to-store trucking, and international container operations
                delivered across industries.
              </p>
            </div>

            <a
              href="#services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col h-full rounded-2xl bg-white border border-slate-200 overflow-hidden transition-all duration-200 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-200/60"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  {!failedImages[project.id] ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-800 to-blue-950 flex items-center justify-center p-4 text-center text-white text-sm font-semibold">
                      {project.title}
                    </div>
                  )}
                </div>

                <div className="flex flex-col flex-1 p-5 sm:p-6">
                  <p className="text-xs font-medium text-slate-500">{project.scope}</p>
                  <h3 className="mt-1.5 text-lg font-bold text-slate-900 tracking-tight">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="mt-auto pt-5">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                    >
                      <span>Project Details</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: Customer Testimonials */}
      <section
        id="testimonials"
        aria-labelledby="testimonials-heading"
        className="bg-white py-20 lg:py-28 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold tracking-widest uppercase text-[#2563EB] mb-3">
              Testimonials
            </p>
            <h2
              id="testimonials-heading"
              className="text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold tracking-tight text-slate-900"
            >
              Trusted by{' '}
              <span className="bg-gradient-to-r from-[#2563EB] to-[#F59E0B] bg-clip-text text-transparent">
                Industry Leaders
              </span>
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              See what our clients say about their experience shipping with Freightbroker.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="relative flex flex-col justify-between rounded-2xl bg-white border border-slate-200 p-8 shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Signature Floating Blue Quote Icon Badge matching reference screenshot */}
                <div
                  aria-hidden="true"
                  className="absolute -top-4 left-7 w-9 h-9 rounded-full bg-[#2563EB] text-white flex items-center justify-center shadow-md shadow-blue-600/25"
                >
                  <Quote className="w-4 h-4 fill-current" />
                </div>

                <blockquote className="mt-3 text-base sm:text-[17px] text-slate-700 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>

                <figcaption className="mt-7 pt-5 border-t border-slate-100 flex items-center gap-3.5">
                  <div
                    aria-hidden="true"
                    className="w-11 h-11 rounded-full bg-[#0E1E4E] text-white font-bold text-sm flex items-center justify-center shrink-0"
                  >
                    {item.initials}
                  </div>
                  <div>
                    <div className="text-sm sm:text-base font-bold text-slate-900">
                      {item.name}
                    </div>
                    <div className="text-xs sm:text-sm text-slate-500">{item.role}</div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 bg-slate-100">
              {!failedImages[selectedProject.id] && (
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              )}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-900/75 text-white hover:bg-slate-900 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                {selectedProject.scope}
              </p>
              <h3 id="project-modal-title" className="mt-1 text-2xl font-bold text-slate-900">
                {selectedProject.title}
              </h3>
              <p className="mt-3 text-slate-600 leading-relaxed">{selectedProject.description}</p>
              <div className="mt-6 flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-medium text-sm hover:bg-slate-50 cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleInquireProject(selectedProject)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm cursor-pointer"
                >
                  <span>Discuss Similar Freight</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
