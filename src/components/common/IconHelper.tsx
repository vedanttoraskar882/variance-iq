import React from "react";
import {
  BarChart3,
  Ship,
  Calculator,
  TrendingUp,
  Network,
  Boxes,
  Wallet,
  Files,
  BrainCircuit,
  History,
  Container,
  LineChart,
  EyeOff,
  ClockAlert,
  TrendingDown,
  AlertTriangle,
  FileSpreadsheet,
  FileX,
  Globe,
  Warehouse,
  ShoppingCart,
  Store,
  Briefcase,
  UserCheck,
  Layers,
  ShieldCheck,
  Lock,
  FileCheck2,
  Shield,
  Building2,
  Database,
  Scale,
  CheckCircle,
  FileCheck,
  Coins,
  RefreshCw,
  Check,
  X,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Info,
  Calendar,
  AlertCircle
} from "lucide-react";

interface DynamicIconProps {
  name: string;
  className?: string;
  size?: number;
}

export const DynamicIcon: React.FC<DynamicIconProps> = ({ name, className = "w-5 h-5", size }) => {
  const iconProps = { className, size };

  switch (name) {
    case "BarChart3": return <BarChart3 {...iconProps} />;
    case "Ship": return <Ship {...iconProps} />;
    case "Calculator": return <Calculator {...iconProps} />;
    case "TrendingUp": return <TrendingUp {...iconProps} />;
    case "Network": return <Network {...iconProps} />;
    case "Boxes": return <Boxes {...iconProps} />;
    case "Wallet": return <Wallet {...iconProps} />;
    case "Files": return <Files {...iconProps} />;
    case "BrainCircuit": return <BrainCircuit {...iconProps} />;
    case "History": return <History {...iconProps} />;
    case "Container": return <Container {...iconProps} />;
    case "LineChart": return <LineChart {...iconProps} />;
    case "EyeOff": return <EyeOff {...iconProps} />;
    case "ClockAlert": return <ClockAlert {...iconProps} />;
    case "TrendingDown": return <TrendingDown {...iconProps} />;
    case "AlertTriangle": return <AlertTriangle {...iconProps} />;
    case "FileSpreadsheet": return <FileSpreadsheet {...iconProps} />;
    case "FileX": return <FileX {...iconProps} />;
    case "Globe": return <Globe {...iconProps} />;
    case "Warehouse": return <Warehouse {...iconProps} />;
    case "ShoppingCart": return <ShoppingCart {...iconProps} />;
    case "Store": return <Store {...iconProps} />;
    case "Briefcase": return <Briefcase {...iconProps} />;
    case "UserCheck": return <UserCheck {...iconProps} />;
    case "Layers": return <Layers {...iconProps} />;
    case "ShieldCheck": return <ShieldCheck {...iconProps} />;
    case "Lock": return <Lock {...iconProps} />;
    case "FileCheck2": return <FileCheck2 {...iconProps} />;
    case "Shield": return <Shield {...iconProps} />;
    case "Building2": return <Building2 {...iconProps} />;
    case "Database": return <Database {...iconProps} />;
    case "Scale": return <Scale {...iconProps} />;
    case "CheckCircle": return <CheckCircle {...iconProps} />;
    case "FileCheck": return <FileCheck {...iconProps} />;
    case "Coins": return <Coins {...iconProps} />;
    case "RefreshCw": return <RefreshCw {...iconProps} />;
    case "Check": return <Check {...iconProps} />;
    case "X": return <X {...iconProps} />;
    case "ArrowRight": return <ArrowRight {...iconProps} />;
    case "ChevronDown": return <ChevronDown {...iconProps} />;
    case "ChevronUp": return <ChevronUp {...iconProps} />;
    case "ExternalLink": return <ExternalLink {...iconProps} />;
    case "Info": return <Info {...iconProps} />;
    case "Calendar": return <Calendar {...iconProps} />;
    case "AlertCircle": return <AlertCircle {...iconProps} />;
    default: return <Info {...iconProps} />;
  }
};
