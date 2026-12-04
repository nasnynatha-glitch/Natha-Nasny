import { Palette, Layout, Search, Share2 } from 'lucide-react';
import { ServiceItem } from '../data/studioData';

interface ServiceIconProps {
  name: ServiceItem['iconName'];
  className?: string;
}

export default function ServiceIcon({ name, className = 'w-5 h-5' }: ServiceIconProps) {
  switch (name) {
    case 'palette':
      return <Palette className={className} strokeWidth={1.5} />;
    case 'layout':
      return <Layout className={className} strokeWidth={1.5} />;
    case 'search':
      return <Search className={className} strokeWidth={1.5} />;
    case 'share':
      return <Share2 className={className} strokeWidth={1.5} />;
  }
}
