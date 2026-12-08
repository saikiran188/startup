import React from 'react';
import {
  TrendingUp,
  Globe,
  Cpu,
  GraduationCap,
  Wrench,
  Video,
  HeartPulse,
  Building2,
  ShoppingBag,
  Store,
  Factory,
  Code2,
  Rocket,
  Briefcase,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Zap,
  ArrowRight,
  MessageSquare,
  FileCode,
  Calendar,
  Layers,
  Sparkles,
  HelpCircle,
  ExternalLink,
  ChevronRight,
  ChevronDown
} from 'lucide-react';

interface IconRendererProps {
  name: string;
  className?: string;
}

export const IconRenderer: React.FC<IconRendererProps> = ({ name, className = 'w-5 h-5' }) => {
  switch (name) {
    case 'TrendingUp':
      return <TrendingUp className={className} />;
    case 'Globe':
      return <Globe className={className} />;
    case 'Cpu':
      return <Cpu className={className} />;
    case 'GraduationCap':
      return <GraduationCap className={className} />;
    case 'Wrench':
      return <Wrench className={className} />;
    case 'Video':
      return <Video className={className} />;
    case 'HeartPulse':
      return <HeartPulse className={className} />;
    case 'Building2':
      return <Building2 className={className} />;
    case 'ShoppingBag':
      return <ShoppingBag className={className} />;
    case 'Store':
      return <Store className={className} />;
    case 'Factory':
      return <Factory className={className} />;
    case 'Code2':
      return <Code2 className={className} />;
    case 'Rocket':
      return <Rocket className={className} />;
    case 'Briefcase':
      return <Briefcase className={className} />;
    case 'CheckCircle2':
      return <CheckCircle2 className={className} />;
    case 'Clock':
      return <Clock className={className} />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} />;
    case 'Zap':
      return <Zap className={className} />;
    case 'ArrowRight':
      return <ArrowRight className={className} />;
    case 'MessageSquare':
      return <MessageSquare className={className} />;
    case 'FileCode':
      return <FileCode className={className} />;
    case 'Calendar':
      return <Calendar className={className} />;
    case 'Layers':
      return <Layers className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    case 'HelpCircle':
      return <HelpCircle className={className} />;
    case 'ExternalLink':
      return <ExternalLink className={className} />;
    case 'ChevronRight':
      return <ChevronRight className={className} />;
    case 'ChevronDown':
      return <ChevronDown className={className} />;
    default:
      return <Sparkles className={className} />;
  }
};
