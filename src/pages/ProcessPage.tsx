import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PAGE_META, PROCESS_STEPS } from '../data/studioData';
import PageSEO from '../components/PageSEO';

export default function ProcessPage() {
  const [activeStep, setActiveStep] = useState(0);
  const currentStep = PROCESS_STEPS[activeStep];

  return (
    <>
      <PageSEO meta={PAGE_META.process} />

      <section className="max-w-[1200px] mx-auto px-6 lg:px-8 pt-12 pb-14 lg:pt-20 lg:pb-16 border-b border-[#344E41]/12">
        <div className="max-w-3xl space-y-5">
          <p className="font-bodoni italic text-lg text-[#344E41]">
            Studio Workflow
          </p>
          <h1 className="font-editorial font-semibold text-[clamp(2.4rem,4.2vw,3.75rem)] leading-[1.08] text-[#344E41]">
            Turning Ideas Into Digital Impact.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#252525]/85">
            Every design, website, and campaign follows a calm, structured five-step
            process—so strategy always leads creative execution.
          </p>
        </div>
      </section>

      {/* Interactive Step Overview Strip */}
      <section className="bg-[#EDE6D6] border-b border-[#344E41]/12">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-14 lg:py-20">
          <div className="flex flex-wrap gap-2 mb-8">
            {PROCESS_STEPS.map((step, index) => {
              const isSelected = activeStep === index;
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#344E41] text-[#F8F7F2] border-[#344E41]'
                      : 'bg-[#F8F7F2] text-[#344E41] border-[#344E41]/20 hover:border-[#344E41]'
                  }`}
                >
                  <span className="tabular-nums mr-1.5">{step.number}.</span>
                  {step.title}
                </button>
              );
            })}
          </div>

          <div className="bg-[#F8F7F2] border border-[#344E41]/15 p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-3">
              <span className="font-editorial text-6xl sm:text-7xl font-semibold text-[#344E41]/25 tabular-nums leading-none block">
                {currentStep.number}
              </span>
              <p className="font-bodoni italic text-lg text-[#344E41] mt-2">
                Stage {activeStep + 1} of {PROCESS_STEPS.length}
              </p>
            </div>
            <div className="lg:col-span-9 space-y-4">
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#344E41]">
                {currentStep.number}. {currentStep.title} &mdash; {currentStep.summary}
              </h2>
              <p className="text-base leading-relaxed text-[#252525]/85">
                {currentStep.details}
              </p>
              <p className="text-xs sm:text-sm text-[#344E41] pt-2 border-t border-[#344E41]/12">
                <span className="font-semibold">Key Output: </span>
                {currentStep.deliverable}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Five-Step Visual Timeline */}
      <section className="max-w-[1200px] mx-auto px-6 lg:px-8 py-16 lg:py-24">
        <div className="max-w-2xl space-y-3 mb-12">
          <p className="font-bodoni italic text-lg text-[#344E41]">
            Step-by-Step Roadmap
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#344E41]">
            How We Move From Brief to Launch.
          </h2>
        </div>

        <div className="space-y-6">
          {PROCESS_STEPS.map((step, index) => (
            <div
              key={step.number}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 border border-[#344E41]/15 bg-[#F8F7F2] p-7 sm:p-8 items-start"
            >
              <div className="md:col-span-2 flex items-baseline gap-3">
                <span className="font-editorial text-4xl font-semibold text-[#344E41] tabular-nums">
                  {step.number}.
                </span>
              </div>

              <div className="md:col-span-4 space-y-1.5">
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#344E41]">
                  {step.title}
                </h3>
                <p className="text-sm font-medium text-[#344E41]/85">{step.summary}</p>
              </div>

              <div className="md:col-span-6 space-y-3">
                <p className="text-sm leading-relaxed text-[#252525]/85">
                  {step.details}
                </p>
                <p className="text-xs text-[#252525]/70">
                  <span className="font-semibold text-[#344E41]">Deliverable: </span>
                  {step.deliverable}
                </p>
                {index < PROCESS_STEPS.length - 1 && (
                  <p className="text-xs text-[#A3B18A] font-medium pt-1">
                    Leads into {PROCESS_STEPS[index + 1].number}. {PROCESS_STEPS[index + 1].title}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#344E41] text-[#F8F7F2]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-14 lg:py-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#F8F7F2]">
              Ready for Step 01: Discover?
            </h2>
            <p className="text-sm sm:text-base text-[#F8F7F2]/85">
              Tell me about your business goals and we will map out a clear first step together.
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
