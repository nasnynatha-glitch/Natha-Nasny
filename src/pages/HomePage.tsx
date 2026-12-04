import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  BRAND,
  PAGE_META,
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  SERVICES,
  STUDIO_IMAGES,
  VALUE_PILLARS,
} from '../data/studioData';
import PageSEO from '../components/PageSEO';
import EditorialImage from '../components/EditorialImage';
import ServiceIcon from '../components/ServiceIcon';
import PortfolioMockupVisual from '../components/PortfolioMockupVisual';
import ProjectModal from '../components/ProjectModal';

export default function HomePage() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const featuredProjects = PORTFOLIO_PROJECTS.slice(0, 3);
  const homeReasons = VALUE_PILLARS.slice(0, 3);

  return (
    <>
      <PageSEO meta={PAGE_META.home} />

      {/* Hero Section */}
      <section className="max-w-[1200px] mx-auto px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#344E41]/80">
                {BRAND.role} &middot; {BRAND.certification}
              </p>

              <h1 className="font-editorial font-semibold text-[clamp(2.5rem,4.5vw,4.1rem)] leading-[1.06] tracking-tight text-[#344E41] max-w-2xl">
                Helping Brands Build a Powerful Digital Presence.
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#252525]/85 max-w-xl">
                I&apos;m Natha Nasny, a creative digital marketer passionate about building
                meaningful digital experiences through creative design, strategic marketing
                and effective online solutions.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#344E41] text-[#F8F7F2] hover:bg-[#2a3f35] transition-colors whitespace-nowrap shrink-0"
                >
                  Grow Your Business With Me
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium text-[#344E41] border border-[#344E41]/30 hover:bg-[#EDE6D6] transition-colors whitespace-nowrap shrink-0"
                >
                  Explore My Work
                </Link>
              </div>
            </div>

            <div className="pt-6 border-t border-[#344E41]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#252525]/75">
              <span className="font-bodoni italic text-base text-[#344E41]">
                {BRAND.tagline}
              </span>
              <span>Canva &middot; WordPress &amp; Elementor &middot; SEO &middot; Social Media</span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="flex-1 overflow-hidden border border-[#344E41]/15 bg-[#EDE6D6]">
              <EditorialImage
                src={STUDIO_IMAGES.workspace}
                alt="Creative digital marketing studio desk of Natha Nasny with laptop, strategy notebook, and natural morning light"
                fallbackTitle="Creative Digital Marketing Studio"
                loading="eager"
                className="w-full h-72 sm:h-96 lg:h-full object-cover"
              />
            </div>
            <p className="text-xs text-[#252525]/70 mt-3">
              Dedicated creative digital marketing studio for startups, SMEs, and growing brands.
            </p>
          </div>
        </div>
      </section>

      {/* Portrait & Short Introduction */}
      <section className="bg-[#EDE6D6] border-y border-[#344E41]/12">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[3/4] max-w-md mx-auto lg:mx-0 overflow-hidden border border-[#344E41]/15 bg-[#F8F7F2]">
                <EditorialImage
                  src={STUDIO_IMAGES.portrait}
                  alt="Editorial portrait of Natha Nasny, Creative Digital Marketer, seated in a warm minimalist studio"
                  fallbackTitle="Natha Nasny"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="font-bodoni italic text-lg text-[#344E41]">
                Meet the Strategist &amp; Designer
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight text-[#344E41]">
                Thoughtful Design Grounded in Practical Marketing Training.
              </h2>
              <p className="text-base leading-relaxed text-[#252525]/85">
                Trained in digital marketing at Haris and Co Academy, I partner with new
                ventures, local businesses, entrepreneurs, and e-commerce founders to bring
                clarity to their online presence.
              </p>
              <p className="text-base leading-relaxed text-[#252525]/85">
                Rather than overwhelming growing brands with jargon, I focus on four
                essential pillars—cohesive Canva branding, clean WordPress and Elementor
                websites, foundational SEO, and intentional social media marketing.
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-6">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#344E41] border-b border-[#344E41] pb-1 hover:opacity-75 transition-opacity"
                >
                  Read My Story
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <span className="text-xs text-[#252525]/70">
                  Startups &middot; Small &amp; Medium Businesses &middot; Personal Brands &middot; E-Commerce
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Service Highlights */}
      <section className="max-w-[1200px] mx-auto px-6 lg:px-8 py-16 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="font-bodoni italic text-lg text-[#344E41]">
              Studio Capabilities
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#344E41]">
              Four Pillars for a Stronger Digital Presence.
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#344E41] border-b border-[#344E41]/40 pb-1 hover:border-[#344E41] transition-colors whitespace-nowrap shrink-0"
          >
            View All Services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="bg-[#F8F7F2] border border-[#344E41]/15 p-7 sm:p-8 flex flex-col justify-between hover:border-[#344E41]/40 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-editorial text-2xl font-medium text-[#344E41]/70 tabular-nums">
                    {service.number}.
                  </span>
                  <div className="w-10 h-10 bg-[#EDE6D6] text-[#344E41] flex items-center justify-center">
                    <ServiceIcon name={service.iconName} />
                  </div>
                </div>

                <h3 className="font-editorial text-2xl font-semibold text-[#344E41]">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#252525]/85">
                  {service.summary}
                </p>

                <ul className="pt-2 space-y-1.5 text-xs text-[#252525]/80">
                  {service.deliverables.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#A3B18A] font-semibold">&mdash;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-[#344E41]/12 flex items-center justify-between">
                <span className="text-xs text-[#252525]/65">{service.shortTitle}</span>
                <Link
                  to={`/services#${service.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#344E41] hover:underline"
                >
                  Explore Details
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Featured Portfolio Projects */}
      <section className="border-t border-[#344E41]/12 bg-[#F8F7F2]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-16 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <p className="font-bodoni italic text-lg text-[#344E41]">
                Selected Concept Works
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#344E41]">
                Creative Work. Strategic Thinking.
              </h2>
              <p className="text-sm text-[#252525]/80">
                Curated concept projects across Canva branding, WordPress design, and social
                media planning illustrating practical studio execution.
              </p>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#344E41] border-b border-[#344E41]/40 pb-1 hover:border-[#344E41] transition-colors whitespace-nowrap shrink-0"
            >
              View Full Portfolio
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="group border border-[#344E41]/15 bg-[#F8F7F2] flex flex-col justify-between hover:border-[#344E41]/40 transition-colors"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="w-full text-left block focus-visible:outline-2"
                    aria-label={`Inspect project: ${project.title}`}
                  >
                    <PortfolioMockupVisual project={project} />
                  </button>
                  <div className="p-6 space-y-2.5">
                    <p className="text-xs text-[#252525]/70">
                      {project.label} &middot; {project.category}
                    </p>
                    <h3 className="font-editorial text-2xl font-semibold text-[#344E41] leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#252525]/80">
                      {project.shortDescription}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#344E41] hover:underline"
                  >
                    View Project Brief
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Me */}
      <section className="bg-[#EDE6D6] border-t border-[#344E41]/12">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-16 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <p className="font-bodoni italic text-lg text-[#344E41]">
                Why Choose Me
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#344E41]">
                Creative Thinking Meets Strategic Execution.
              </h2>
            </div>
            <Link
              to="/why-work-with-me"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#344E41] border-b border-[#344E41]/40 pb-1 hover:border-[#344E41] transition-colors whitespace-nowrap shrink-0"
            >
              More About Working Together
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {homeReasons.map((pillar) => (
              <div
                key={pillar.number}
                className="bg-[#F8F7F2] border border-[#344E41]/12 p-7 space-y-3"
              >
                <span className="font-editorial text-xl font-medium text-[#344E41]/70 tabular-nums block">
                  {pillar.number}.
                </span>
                <h3 className="font-editorial text-2xl font-semibold text-[#344E41]">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#252525]/85">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Contact CTA */}
      <section className="bg-[#344E41] text-[#F8F7F2]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <p className="font-bodoni italic text-lg text-[#A3B18A]">
                Ready to Strengthen Your Brand?
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F8F7F2] leading-tight">
                Let&apos;s Grow Your Business Together.
              </h2>
              <p className="text-sm sm:text-base text-[#F8F7F2]/85 max-w-2xl leading-relaxed">
                Whether you are launching a new startup or refreshing an existing website and
                social presence, let&apos;s build a clear, creative digital foundation.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 text-sm font-medium bg-[#F8F7F2] text-[#344E41] hover:bg-[#EDE6D6] transition-colors whitespace-nowrap shrink-0"
              >
                Let&apos;s Start a Project
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
