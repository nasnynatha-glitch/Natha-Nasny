import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PAGE_META, SERVICES } from '../data/studioData';
import PageSEO from '../components/PageSEO';
import ServiceIcon from '../components/ServiceIcon';

export default function ServicesPage() {
  return (
    <>
      <PageSEO meta={PAGE_META.services} />

      <section className="max-w-[1200px] mx-auto px-6 lg:px-8 pt-12 pb-14 lg:pt-20 lg:pb-16 border-b border-[#344E41]/12">
        <div className="max-w-3xl space-y-5">
          <p className="font-bodoni italic text-lg text-[#344E41]">
            Studio Services
          </p>
          <h1 className="font-editorial font-semibold text-[clamp(2.4rem,4.2vw,3.75rem)] leading-[1.08] text-[#344E41]">
            Creative Services Built for Online Growth.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#252525]/85">
            Designed for startups, small and medium businesses, personal brands, and
            e-commerce stores seeking cohesive visuals, user-friendly websites, and
            consistent digital visibility.
          </p>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-6 lg:px-8 py-14 lg:py-20 space-y-12">
        {SERVICES.map((service, index) => {
          const isAlternate = index % 2 === 1;
          return (
            <article
              key={service.id}
              id={service.id}
              className={`border border-[#344E41]/15 p-8 sm:p-10 lg:p-12 ${
                isAlternate ? 'bg-[#EDE6D6]' : 'bg-[#F8F7F2]'
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <div className="lg:col-span-5 space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#344E41] text-[#F8F7F2] flex items-center justify-center shrink-0">
                      <ServiceIcon name={service.iconName} className="w-5 h-5" />
                    </div>
                    <span className="font-editorial text-2xl font-medium text-[#344E41]/75 tabular-nums">
                      Service {service.number}
                    </span>
                  </div>

                  <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#344E41] leading-tight">
                    {service.title}
                  </h2>

                  <p className="text-sm sm:text-base leading-relaxed text-[#252525]/85">
                    {service.summary}
                  </p>

                  <p className="text-xs text-[#252525]/75 pt-1">
                    <span className="font-semibold text-[#344E41]">Best Suited For: </span>
                    {service.idealFor}
                  </p>

                  <div className="pt-2">
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-2 px-6 py-3 text-xs sm:text-sm font-medium bg-[#344E41] text-[#F8F7F2] hover:bg-[#2a3f35] transition-colors whitespace-nowrap shrink-0"
                    >
                      Inquire About {service.shortTitle}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 lg:pt-0 border-t lg:border-t-0 lg:border-l border-[#344E41]/15 lg:pl-10">
                  <div className="space-y-4">
                    <h3 className="font-editorial text-2xl font-semibold text-[#344E41]">
                      What&apos;s Included
                    </h3>
                    <ul className="space-y-3 text-sm text-[#252525]/85">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#344E41] shrink-0 mt-0.5" strokeWidth={2} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-editorial text-2xl font-semibold text-[#344E41]">
                      Business Benefits
                    </h3>
                    <ul className="space-y-3 text-sm text-[#252525]/85">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2.5">
                          <span className="text-[#344E41] font-semibold">&mdash;</span>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <section className="bg-[#344E41] text-[#F8F7F2]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-14 lg:py-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#F8F7F2]">
              Not Sure Which Service to Start With?
            </h2>
            <p className="text-sm sm:text-base text-[#F8F7F2]/85">
              Share your current website or social links and we can outline a clear,
              realistic starting package for your brand.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#F8F7F2] text-[#344E41] hover:bg-[#EDE6D6] transition-colors whitespace-nowrap shrink-0"
          >
            Let&apos;s Start a Project
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
