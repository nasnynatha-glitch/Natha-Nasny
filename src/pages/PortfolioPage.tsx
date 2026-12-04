import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  PAGE_META,
  PORTFOLIO_PROJECTS,
  PortfolioCategory,
  PortfolioProject,
} from '../data/studioData';
import PageSEO from '../components/PageSEO';
import PortfolioMockupVisual from '../components/PortfolioMockupVisual';
import ProjectModal from '../components/ProjectModal';

const CATEGORIES: PortfolioCategory[] = [
  'All',
  'Canva Designs',
  'Website Designs',
  'SEO Projects',
  'Social Media Marketing',
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <>
      <PageSEO meta={PAGE_META.portfolio} />

      <section className="max-w-[1200px] mx-auto px-6 lg:px-8 pt-12 pb-10 lg:pt-20 lg:pb-12">
        <div className="max-w-3xl space-y-5">
          <p className="font-bodoni italic text-lg text-[#344E41]">
            Selected Works &amp; Concept Studies
          </p>
          <h1 className="font-editorial font-semibold text-[clamp(2.4rem,4.2vw,3.75rem)] leading-[1.08] text-[#344E41]">
            Creative Work. Strategic Thinking.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#252525]/85">
            Explore practical portfolio pieces spanning Canva brand creatives, WordPress
            &amp; Elementor website layouts, on-page SEO audits, and social media
            campaigns. Sample works are transparently marked as Concept Projects.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter portfolio projects by category"
          className="mt-10 flex flex-wrap items-center gap-2 p-1.5 bg-[#EDE6D6] border border-[#344E41]/12 w-fit max-w-full"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#344E41] text-[#F8F7F2]'
                    : 'text-[#344E41] hover:bg-[#F8F7F2]/60'
                }`}
              >
                {category === 'All' ? 'All Projects' : category}
              </button>
            );
          })}
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-6 lg:px-8 pb-20">
        {filteredProjects.length === 0 ? (
          <div className="border border-[#344E41]/15 bg-[#EDE6D6]/50 p-12 text-center space-y-3">
            <p className="font-editorial text-2xl text-[#344E41]">
              No projects match this filter right now.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="px-5 py-2 text-xs font-medium bg-[#344E41] text-[#F8F7F2]"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group border border-[#344E41]/15 bg-[#F8F7F2] flex flex-col justify-between hover:border-[#344E41]/40 transition-colors"
              >
                <div>
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedProject(project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                    className="cursor-pointer focus-visible:outline-2"
                    aria-label={`Open full project details for ${project.title}`}
                  >
                    <PortfolioMockupVisual
                      project={project}
                      aspectClass="aspect-[4/3]"
                      interactiveWireframe
                    />
                  </div>

                  <div className="p-7 space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#252525]/70">
                      <span className="font-medium text-[#344E41]">{project.label}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{project.category}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span className="tabular-nums">{project.year}</span>
                    </div>

                    <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#344E41] leading-snug">
                      {project.title}
                    </h2>

                    <p className="text-sm leading-relaxed text-[#252525]/85">
                      {project.shortDescription}
                    </p>

                    <div className="pt-3 border-t border-[#344E41]/10 space-y-2 text-xs text-[#252525]/80">
                      <p>
                        <span className="font-semibold text-[#344E41]">Objective: </span>
                        {project.objective}
                      </p>
                      <p>
                        <span className="font-semibold text-[#344E41]">Tools: </span>
                        {project.tools.join(' · ')}
                      </p>
                      <p>
                        <span className="font-semibold text-[#344E41]">Outcome: </span>
                        {project.outcome}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-7 pb-7 pt-2 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#344E41] border-b border-[#344E41]/40 pb-0.5 hover:border-[#344E41] transition-colors"
                  >
                    Inspect Case Study
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="bg-[#EDE6D6] border-t border-[#344E41]/12">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-14 lg:py-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#344E41]">
              Want to Build Something Tailored for Your Business?
            </h2>
            <p className="text-sm sm:text-base text-[#252525]/85">
              Let&apos;s discuss your brand aesthetic, website structure, or social media goals.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#344E41] text-[#F8F7F2] hover:bg-[#2a3f35] transition-colors whitespace-nowrap shrink-0"
          >
            Let&apos;s Start a Project
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
