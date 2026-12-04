import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  BRAND,
  CORE_SKILLS,
  PAGE_META,
  VALUE_PILLARS,
} from '../data/studioData';
import PageSEO from '../components/PageSEO';

export default function WhyWorkWithMePage() {
  return (
    <>
      <PageSEO meta={PAGE_META.whyMe} />

      <section className="max-w-[1200px] mx-auto px-6 lg:px-8 pt-12 pb-14 lg:pt-20 lg:pb-16 border-b border-[#344E41]/12">
        <div className="max-w-3xl space-y-5">
          <p className="font-bodoni italic text-lg text-[#344E41]">
            Why Work With Me
          </p>
          <h1 className="font-editorial font-semibold text-[clamp(2.4rem,4.2vw,3.75rem)] leading-[1.08] text-[#344E41]">
            Creative Thinking Meets Strategic Execution.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#252525]/85">
            Working with an independent creative digital marketer means direct
            collaboration, genuine care for your brand identity, and thoughtful
            execution without agency layers.
          </p>
        </div>
      </section>

      {/* Six Value Pillars */}
      <section className="max-w-[1200px] mx-auto px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {VALUE_PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className="border border-[#344E41]/15 bg-[#F8F7F2] p-7 sm:p-8 space-y-3"
            >
              <span className="font-editorial text-2xl font-medium text-[#344E41]/70 tabular-nums block">
                {pillar.number}.
              </span>
              <h2 className="font-editorial text-2xl font-semibold text-[#344E41] leading-snug">
                {pillar.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#252525]/85">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Core Skills Section */}
      <section className="bg-[#EDE6D6] border-y border-[#344E41]/12">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-4">
              <p className="font-bodoni italic text-lg text-[#344E41]">
                Core Studio Toolkit
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#344E41]">
                Focused Skills for Modern Growing Brands.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#252525]/85">
                Trained at Haris and Co Academy and honed through structured concept
                projects, my toolkit brings design, web layout, search clarity, and social
                engagement under one cohesive roof.
              </p>
            </div>

            <div className="lg:col-span-8 space-y-4">
              {CORE_SKILLS.map((skill) => (
                <div
                  key={skill.name}
                  className="bg-[#F8F7F2] border border-[#344E41]/15 p-6 sm:p-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-start"
                >
                  <div className="sm:col-span-4">
                    <h3 className="font-editorial text-2xl font-semibold text-[#344E41]">
                      {skill.name}
                    </h3>
                    <p className="text-xs text-[#344E41]/75 mt-1">{skill.focus}</p>
                  </div>
                  <div className="sm:col-span-8">
                    <p className="text-sm leading-relaxed text-[#252525]/85">
                      {skill.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Honest Positioning */}
      <section className="max-w-[1200px] mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="border border-[#344E41]/15 bg-[#F8F7F2] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs font-medium text-[#344E41]/75">
              {BRAND.certification}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#344E41]">
              Fresh Perspective. Dedicated Craft.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#252525]/85">
              As a trained early-career digital marketer, I bring undivided attention to
              every brief—without inflated promises or recycled templates. You get modern
              visual sensibility, structured research, and transparent communication from
              first conversation to launch.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#344E41] text-[#F8F7F2] hover:bg-[#2a3f35] transition-colors whitespace-nowrap shrink-0"
            >
              Let&apos;s Start a Project
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-[#344E41] border border-[#344E41]/30 hover:bg-[#EDE6D6] transition-colors whitespace-nowrap shrink-0"
            >
              Explore Concept Work
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
