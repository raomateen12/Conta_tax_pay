import { LucideIcon } from "lucide-react";
import React from "react";

interface BenefitCardProps {
  icon: LucideIcon | (() => React.ReactNode);
  title: string;
  subtitle?: string;
  className?: string;
  iconBgColor?: string;
}

const BenefitCard = ({
  icon: Icon,
  title,
  subtitle,
  className = "",
  iconBgColor = "bg-primary/10",
}: BenefitCardProps) => {
  const isCustomIcon = typeof Icon === 'function' && !('$$typeof' in Icon);
  
  return (
    <div
      className={`bg-white/70 backdrop-blur-[40px] border border-white/20 rounded-xl p-2.5 md:p-3 flex items-center gap-2 md:gap-3 transition-all duration-300 hover:shadow-card-hover shadow-sm ${className}`}
    >
      <div className={`w-8 h-8 md:w-9 md:h-9 rounded-lg flex items-center justify-center flex-shrink-0`}>
        {isCustomIcon ? (
          <Icon />
        ) : (
          <Icon className="w-4 h-4 md:w-5 md:h-5 text-primary" />
        )}
      </div>
      <div className="min-w-0">
        <p className="font-semibold text-sm md:text-base text-foreground leading-tight">{title}</p>
        {subtitle && (
          <p className="text-xs md:text-sm text-muted-foreground mt-0.5">{subtitle}</p>
        )}
      </div>
    </div>
  );
};

export default BenefitCard;
