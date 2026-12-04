import { Link } from 'react-router-dom';
import { ArrowRight, Award } from 'lucide-react';
import { BRAND, CORE_SKILLS, PAGE_META, STUDIO_IMAGES } from '../data/studioData';
import PageSEO from '../components/PageSEO';
import EditorialImage from '../components/EditorialImage';

export default function AboutPage() {
  return (
    <>
      <PageSEO meta={PAGE_META.about} />

      {/* Page Hero & Portrait */}
      <section className="max-w-[1200px] mx-auto px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <p className="font-bodoni italic text-lg text-[#344E41]">
              About {BRAND.name}
            </p>
            <h1 className="font-editorial font-semibold text-[clamp(2.4rem,4.2vw,3.75rem)] leading-[1.08] text-[#344E41]">
              A Creative Mind Behind Digital Growth.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#252525]/85">
              I&apos;m Natha Nasny, a creative digital marketer with professional training from
              Haris and Co Academy. I focus on Canva graphic design, website designing, SEO
              and social media marketing. My goal is to help businesses establish a strong
              online presence through creative ideas and strategic digital solutions.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#344E41] text-[#F8F7F2] hover:bg-[#2a3f35] transition-colors whitespace-nowrap shrink-0"
              >
                Explore Services
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center px-6 py-3.5 text-sm font-medium text-[#344E41] border border-[#344E41]/30 hover:bg-[#EDE6D6] transition-colors whitespace-nowrap shrink-0"
              >
                View Concept Projects
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[3/4] lg:h-full w-full overflow-hidden border border-[#344E41]/15 bg-[#EDE6D6]">
              <EditorialImage
                src={STUDIO_IMAGES.portrait}
                alt="Portrait of Natha Nasny, Creative Digital Marketer, in her natural-light studio"
                fallbackTitle="Natha Nasny"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Journey & Education */}
      <section className="bg-[#EDE6D6] border-y border-[#344E41]/12">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-5">
              <p className="font-bodoni italic text-lg text-[#344E41]">
                My Journey Into Digital Marketing
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#344E41]">
                Combining Visual Curiosity With Structured Strategy.
              </h2>
              <p className="text-base leading-relaxed text-[#252525]/85">
                My interest in digital marketing started with noticing how much thoughtful
                presentation changes the way people perceive a business. Great products and
                honest services often go unnoticed simply because their website feels
                dated or their social channels lack visual consistency.
              </p>
              <p className="text-base leading-relaxed text-[#252525]/85">
                To turn creative curiosity into reliable practice, I pursued formal training
                and hands-on project work covering visual design, WordPress website
                architecture, search engine fundamentals, and audience-first social media
                planning. Today, I bring that combined toolkit to startups, small and
                medium businesses, personal brands, and e-commerce founders building their
                footing online.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#F8F7F2] border border-[#344E41]/15 p-8 space-y-5 h-full flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="w-11 h-11 bg-[#EDE6D6] text-[#344E41] flex items-center justify-center">
                    <Award className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <p className="text-xs font-medium tracking-wide text-[#344E41]/75">
                    Education &amp; Certification
                  </p>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#344E41]">
                    Digital Marketing Training
                  </h3>
                  <p className="font-bodoni italic text-lg text-[#344E41]">
                    Haris and Co Academy
                  </p>
                  <p className="text-sm leading-relaxed text-[#252525]/85">
                    Completed comprehensive agency-style training encompassing practical
                    campaigns, WordPress &amp; Elementor website creation, on-page SEO
                    structuring, Canva design systems, and social media strategy.
                  </p>
                </div>

                <div className="pt-4 border-t border-[#344E41]/12 text-xs text-[#252525]/75">
                  Focus: Practical project execution &amp; modern digital studio standards
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Expertise */}
      <section className="max-w-[1200px] mx-auto px-6 lg:px-8 py-16 lg:py-24">
        <div className="space-y-3 max-w-2xl mb-12">
          <p className="font-bodoni italic text-lg text-[#344E41]">
            Skills &amp; Expertise
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#344E41]">
            Practical Capabilities Built Around Brand Clarity.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CORE_SKILLS.map((skill, idx) => (
            <div
              key={skill.name}
              className="border border-[#344E41]/15 bg-[#F8F7F2] p-7 space-y-3"
            >
              <span className="font-editorial text-xl text-[#344E41]/70 tabular-nums block">
                0{idx + 1}.
              </span>
              <h3 className="font-editorial text-2xl font-semibold text-[#344E41]">
                {skill.name}
              </h3>
              <p className="text-xs font-medium text-[#344E41]/80">{skill.focus}</p>
              <p className="text-sm leading-relaxed text-[#252525]/85">
                {skill.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission, Vision & Working Approach */}
      <section className="bg-[#EDE6D6] border-t border-[#344E41]/12">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-16 lg:py-24 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#F8F7F2] border border-[#344E41]/15 p-8 space-y-3">
              <p className="font-bodoni italic text-base text-[#344E41]">My Mission</p>
              <h2 className="font-editorial text-3xl font-semibold text-[#344E41]">
                Make Strong Digital Branding Accessible.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#252525]/85">
                To help startups, entrepreneurs, and small businesses translate their real
                value into thoughtful designs, usable websites, and clear digital
                communication that builds genuine customer trust.
              </p>
            </div>

            <div className="bg-[#F8F7F2] border border-[#344E41]/15 p-8 space-y-3">
              <p className="font-bodoni italic text-base text-[#344E41]">My Vision</p>
              <h2 className="font-editorial text-3xl font-semibold text-[#344E41]">
                Grow Alongside Meaningful Brands.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#252525]/85">
                To grow as a trusted creative digital marketing partner known for honest
                collaboration, calm visual craft, and strategies that evolve steadily with
                each business.
              </p>
            </div>
          </div>

          <div className="bg-[#F8F7F2] border border-[#344E41]/15 p-8 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-3">
                <p className="font-bodoni italic text-base text-[#344E41]">
                  Personal Working Approach
                </p>
                <h2 className="font-editorial text-3xl font-semibold text-[#344E41]">
                  Attentive, Transparent &amp; Detail-Led.
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#252525]/85">
                  I believe good marketing feels respectful—never noisy or rushed. Every
                  project receives dedicated personal focus: listening first, keeping
                  layouts uncluttered, writing clear copy, checking mobile usability, and
                  communicating openly at every milestone.
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#344E41] text-[#F8F7F2] hover:bg-[#2a3f35] transition-colors whitespace-nowrap shrink-0"
                >
                  Let&apos;s Start a Project
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
