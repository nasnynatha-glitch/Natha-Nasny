import { useState } from 'react';
import { Monitor, Smartphone } from 'lucide-react';
import { PortfolioProject } from '../data/studioData';
import EditorialImage from './EditorialImage';

interface PortfolioMockupVisualProps {
  project: PortfolioProject;
  aspectClass?: string;
  interactiveWireframe?: boolean;
}

export default function PortfolioMockupVisual({
  project,
  aspectClass = 'aspect-[4/3]',
  interactiveWireframe = false,
}: PortfolioMockupVisualProps) {
  const [wireframeMode, setWireframeMode] = useState<'desktop' | 'mobile'>('desktop');

  if (project.image) {
    return (
      <div className={`w-full overflow-hidden bg-[#EDE6D6] ${aspectClass}`}>
        <EditorialImage
          src={project.image}
          alt={project.imageAlt}
          fallbackTitle={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (project.mockupType === 'canva-poster') {
    return (
      <div
        className={`w-full bg-[#EDE6D6] p-6 sm:p-8 flex items-center justify-center overflow-hidden ${aspectClass}`}
      >
        <div className="grid grid-cols-12 gap-3 w-full max-w-md items-stretch">
          <div className="col-span-7 bg-[#F8F7F2] border border-[#344E41]/15 p-4 sm:p-5 flex flex-col justify-between">
            <div>
              <p className="text-[10px] tracking-widest text-[#344E41]/70 font-medium">
                SEASONAL EDITION
              </p>
              <h4 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#344E41] leading-none mt-1.5">
                Café Lumière
              </h4>
              <p className="font-bodoni italic text-xs text-[#252525]/75 mt-1">
                Artisan Botanical Roast
              </p>
            </div>
            <div className="my-4 h-px bg-[#344E41]/15" />
            <div className="space-y-1.5 text-[11px] text-[#252525]/85">
              <div className="flex justify-between">
                <span>Cardamom Oat Latte</span>
                <span className="tabular-nums font-medium text-[#344E41]">Menu 01</span>
              </div>
              <div className="flex justify-between">
                <span>Sage Honey Cold Brew</span>
                <span className="tabular-nums font-medium text-[#344E41]">Menu 02</span>
              </div>
              <div className="flex justify-between">
                <span>Almond Pistachio Tart</span>
                <span className="tabular-nums font-medium text-[#344E41]">Menu 03</span>
              </div>
            </div>
            <div className="mt-4 pt-2 border-t border-[#344E41]/10 flex items-center justify-between text-[10px] text-[#344E41]">
              <span>A4 Print Poster</span>
              <span>Canva Template</span>
            </div>
          </div>

          <div className="col-span-5 flex flex-col gap-3">
            <div className="flex-1 bg-[#344E41] text-[#F8F7F2] p-4 flex flex-col justify-between">
              <span className="text-[10px] tracking-wider text-[#A3B18A]">STORY AD</span>
              <div>
                <p className="font-editorial text-lg leading-tight">
                  Morning Calm in Every Cup
                </p>
                <p className="text-[10px] text-[#F8F7F2]/75 mt-1.5">
                  Swipe to view seasonal menu
                </p>
              </div>
            </div>
            <div className="bg-[#A3B18A]/30 border border-[#344E41]/15 p-3">
              <div className="flex items-center gap-1.5">
                <span className="w-4 h-4 bg-[#344E41] inline-block" />
                <span className="w-4 h-4 bg-[#A3B18A] inline-block" />
                <span className="w-4 h-4 bg-[#EDE6D6] border border-[#344E41]/20 inline-block" />
                <span className="w-4 h-4 bg-[#F8F7F2] border border-[#344E41]/20 inline-block" />
              </div>
              <p className="text-[10px] text-[#344E41] mt-2 font-medium">
                Brand Palette Kit
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`w-full bg-[#EDE6D6] p-5 sm:p-7 flex flex-col justify-between overflow-hidden ${aspectClass}`}
    >
      {interactiveWireframe && (
        <div className="flex items-center justify-end gap-1.5 mb-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setWireframeMode('desktop');
            }}
            className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium transition-colors ${
              wireframeMode === 'desktop'
                ? 'bg-[#344E41] text-[#F8F7F2]'
                : 'bg-[#F8F7F2] text-[#344E41] hover:bg-[#F8F7F2]/80'
            }`}
          >
            <Monitor className="w-3 h-3" />
            Desktop
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setWireframeMode('mobile');
            }}
            className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium transition-colors ${
              wireframeMode === 'mobile'
                ? 'bg-[#344E41] text-[#F8F7F2]'
                : 'bg-[#F8F7F2] text-[#344E41] hover:bg-[#F8F7F2]/80'
            }`}
          >
            <Smartphone className="w-3 h-3" />
            Mobile
          </button>
        </div>
      )}

      <div className="flex-1 flex items-center justify-center">
        <div
          className={`bg-[#F8F7F2] border border-[#344E41]/18 transition-all duration-200 overflow-hidden ${
            wireframeMode === 'mobile' ? 'w-48' : 'w-full max-w-md'
          }`}
        >
          <div className="px-3.5 py-2 border-b border-[#344E41]/12 flex items-center justify-between bg-[#F8F7F2]">
            <span className="font-editorial text-xs font-semibold text-[#344E41]">
              Kora Holistic Studio
            </span>
            <span className="text-[9px] text-[#252525]/60">
              {wireframeMode === 'mobile' ? 'Menu' : 'About · Care · Book'}
            </span>
          </div>

          <div
            className={`p-4 grid gap-3 items-center ${
              wireframeMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-12'
            }`}
          >
            <div className={wireframeMode === 'mobile' ? '' : 'col-span-7'}>
              <p className="text-[9px] text-[#344E41]/70">Elementor Landing Architecture</p>
              <p className="font-editorial text-base font-semibold text-[#344E41] leading-tight mt-1">
                Balanced Care for Everyday Wellbeing
              </p>
              <div className="mt-2.5 inline-block bg-[#344E41] text-[#F8F7F2] text-[9px] px-2.5 py-1">
                Book Consultation
              </div>
            </div>
            <div
              className={`bg-[#A3B18A]/25 border border-[#344E41]/15 p-3 ${
                wireframeMode === 'mobile' ? 'h-16' : 'col-span-5 h-24'
              } flex flex-col justify-end`}
            >
              <span className="text-[9px] text-[#344E41] font-medium">Hero Media Frame</span>
            </div>
          </div>

          <div className="px-4 pb-3.5 grid grid-cols-3 gap-2">
            <div className="bg-[#EDE6D6]/70 p-2">
              <div className="h-1.5 w-8 bg-[#344E41]/40 mb-1" />
              <div className="h-1 w-full bg-[#252525]/15" />
            </div>
            <div className="bg-[#EDE6D6]/70 p-2">
              <div className="h-1.5 w-8 bg-[#344E41]/40 mb-1" />
              <div className="h-1 w-full bg-[#252525]/15" />
            </div>
            <div className="bg-[#EDE6D6]/70 p-2">
              <div className="h-1.5 w-8 bg-[#344E41]/40 mb-1" />
              <div className="h-1 w-full bg-[#252525]/15" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
