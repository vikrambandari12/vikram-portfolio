import React from 'react';
import {
  Clock,
  Server,
  Network,
  Zap,
  ShieldCheck,
  CheckCircle2,
  Code2,
  ShieldAlert,
  Database,
  Cloud,
  Layers,
  Terminal,
  Layout,
  ExternalLink,
  Mail,
  Phone,
  MapPin,
  Download,
  Copy,
  Check,
  ChevronRight,
  Menu,
  X,
  Cpu,
  ArrowRight,
  FileText,
  Lock,
  Workflow,
  Sparkles,
  Search,
  Building2,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './BrandIcons';

interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

export const IconHelper: React.FC<IconProps> = ({ name, className = "w-5 h-5", size }) => {
  if (name === 'Linkedin') return <LinkedinIcon className={className} size={size} />;
  if (name === 'Github') return <GithubIcon className={className} size={size} />;

  const iconMap: Record<string, React.ElementType> = {
    Clock,
    Server,
    Network,
    Zap,
    ShieldCheck,
    CheckCircle2,
    Code2,
    ShieldAlert,
    Database,
    Cloud,
    Layers,
    Terminal,
    Layout,
    ExternalLink,
    Mail,
    Phone,
    MapPin,
    Download,
    Copy,
    Check,
    ChevronRight,
    Menu,
    X,
    Cpu,
    ArrowRight,
    FileText,
    Lock,
    Workflow,
    Sparkles,
    Search,
    Building2,
    Calendar,
    AlertCircle
  };

  const IconComponent = iconMap[name] || Cpu;
  return <IconComponent className={className} size={size} />;
};
