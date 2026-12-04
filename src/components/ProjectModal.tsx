import { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PortfolioProject } from '../data/studioData';
import PortfolioMockupVisual from './PortfolioMockupVisual';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#252525]/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-[#F8F7F2] border border-[#344E41]/20 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-[#F8F7F2]/95 backdrop-blur-xs border-b border-[#344E41]/12 px-6 py-4 flex items-center justify-between gap-4">
          <div className="text-xs text-[#252525]/70 flex items-center gap-2 min-w-0 truncate">
            <span className="font-medium text-[#344E41]">{project.label}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{project.category}</span>
            <span aria-hidden="true">&middot;</span>
            <span className="tabular-nums">{project.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="w-9 h-9 inline-flex items-center justify-center text-[#344E41] border border-[#344E41]/20 hover:bg-[#EDE6D6] transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          <PortfolioMockupVisual
            project={project}
            aspectClass="aspect-[16/10]"
            interactiveWireframe
          />

          <div className="space-y-3">
            <h2
              id="project-modal-title"
              className="font-editorial text-3xl sm:text-4xl font-semibold text-[#344E41]"
            >
              {project.title}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#252525]/85">
              {project.shortDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-[#344E41]/15">
            <div className="space-y-4">
              <div>
                <h3 className="font-editorial text-xl font-semibold text-[#344E41]">
                  Project Objective
                </h3>
                <p className="text-sm leading-relaxed text-[#252525]/85 mt-1.5">
                  {project.objective}
                </p>
              </div>
              <div>
                <h3 className="font-editorial text-xl font-semibold text-[#344E41]">
                  Strategic Approach
                </h3>
                <p className="text-sm leading-relaxed text-[#252525]/85 mt-1.5">
                  {project.approach}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="font-editorial text-xl font-semibold text-[#344E41]">
                  Deliverables
                </h3>
                <ul className="mt-1.5 space-y-1.5 text-sm text-[#252525]/85">
                  {project.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#344E41] font-medium">&mdash;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-editorial text-xl font-semibold text-[#344E41]">
                  Tools Used
                </h3>
                <p className="text-sm text-[#252525]/80 mt-1.5">
                  {project.tools.join(' · ')}
                </p>
              </div>
              <div>
                <h3 className="font-editorial text-xl font-semibold text-[#344E41]">
                  Outcome
                </h3>
                <p className="text-sm leading-relaxed text-[#252525]/85 mt-1.5">
                  {project.outcome}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-[#344E41]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-[#252525]/70">
              Note: Sample work clearly presented as a {project.label.toLowerCase()} demonstrating studio workflow and design capability.
            </p>
            <Link
              to={`/contact?service=${encodeURIComponent(project.category)}`}
              onClick={onClose}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-[#344E41] text-[#F8F7F2] hover:bg-[#2a3f35] transition-colors whitespace-nowrap shrink-0"
            >
              Discuss a Similar Project
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
