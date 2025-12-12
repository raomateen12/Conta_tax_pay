import { Shield, Zap, TrendingUp } from "lucide-react";
import BenefitCard from "./BenefitCard";
import AccuracyGraph from "./AccuracyGraph";

// Custom Icons
const ShieldIcon = () => (
  <Shield className="w-10 h-10 text-blue-600" strokeWidth={1.5} />
);

const EnergyIcon = () => (
  <Zap className="w-8 h-8 text-blue-600" strokeWidth={1.5} />
);

const MultiCurrencyIcon = () => (
  <div className="relative w-10 h-10">
    <div className="absolute top-0 left-0 w-7 h-7 rounded-full border-2 border-blue-600 flex items-center justify-center text-blue-600 text-xs font-semibold bg-white">
      $
    </div>
    <div className="absolute top-1 left-3 w-7 h-7 rounded-full border-2 border-blue-600 flex items-center justify-center text-blue-600 text-xs font-semibold bg-white">
      €
    </div>
    <div className="absolute top-2 left-1.5 w-7 h-7 rounded-full border-2 border-blue-600 flex items-center justify-center text-blue-600 text-xs font-semibold bg-white">
      ¥
    </div>
  </div>
);

const IncreaseIcon = () => (
  <TrendingUp className="w-8 h-8 text-blue-600" strokeWidth={1.5} />
);

const KeyBenefits = () => {
  return (
    <section className="relative py-8 md:py-12 overflow-hidden">
      {/* Decorative SVGs - Bottom Left */}
      <div className="absolute bottom-0 left-4 z-0">
        <svg width="750" height="375" viewBox="0 0 750 375" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="gradient1" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.5" />
              <stop offset="25%" stopColor="#0EA5E9" stopOpacity="0.42" />
              <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.35" />
              <stop offset="75%" stopColor="#7DD3FC" stopOpacity="0.25" />
              <stop offset="90%" stopColor="#8B5CF6" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="375" cy="187.5" rx="300" ry="150" fill="url(#gradient1)" filter="blur(30px)" />
        </svg>
      </div>
      <div className="absolute bottom-0 left-[280px] z-0">
        <svg width="700" height="350" viewBox="0 0 700 350" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="gradient2" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.48" />
              <stop offset="30%" stopColor="#38BDF8" stopOpacity="0.4" />
              <stop offset="55%" stopColor="#60A5FA" stopOpacity="0.32" />
              <stop offset="80%" stopColor="#A5F3FC" stopOpacity="0.2" />
              <stop offset="95%" stopColor="#A78BFA" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="350" cy="175" rx="280" ry="140" fill="url(#gradient2)" filter="blur(28px)" />
        </svg>
      </div>

      {/* Decorative SVGs - Bottom Right */}
      <div className="absolute bottom-0 right-4 z-0">
        <svg width="800" height="400" viewBox="0 0 800 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="gradient3" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.52" />
              <stop offset="28%" stopColor="#0EA5E9" stopOpacity="0.44" />
              <stop offset="52%" stopColor="#3B82F6" stopOpacity="0.36" />
              <stop offset="78%" stopColor="#7DD3FC" stopOpacity="0.24" />
              <stop offset="92%" stopColor="#8B5CF6" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="400" cy="200" rx="320" ry="160" fill="url(#gradient3)" filter="blur(32px)" />
        </svg>
      </div>
      <div className="absolute bottom-0 right-[300px] z-0">
        <svg width="725" height="362.5" viewBox="0 0 725 362.5" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="gradient4" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.5" />
              <stop offset="32%" stopColor="#38BDF8" stopOpacity="0.4" />
              <stop offset="58%" stopColor="#60A5FA" stopOpacity="0.3" />
              <stop offset="82%" stopColor="#A5F3FC" stopOpacity="0.18" />
              <stop offset="94%" stopColor="#A78BFA" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="362.5" cy="181.25" rx="290" ry="145" fill="url(#gradient4)" filter="blur(30px)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Top Row - Encrypted Data (left) + GDPR (right) */}
        <div className="hidden lg:flex justify-between items-start mb-4">
          <div className="float-animation">
            <BenefitCard
              icon={ShieldIcon}
              title="Encrypted Data"
              className="shadow-card"
            />
          </div>
          <div className="float-animation-delayed-2">
            <BenefitCard
              icon={EnergyIcon}
              title="GDPR Compliance (global"
              subtitle="security emphasis)"
              className="shadow-card"
            />
          </div>
        </div>

        {/* Middle Row - Multi-Currency (left) + Key Benefits Title (center) + Scalable (right) */}
        <div className="hidden lg:grid lg:grid-cols-3 items-center gap-8 mb-6">
          <div className="float-animation-delayed ml-16">
            <BenefitCard
              icon={MultiCurrencyIcon}
              title="Multi-Currency Support"
              subtitle="for International Businesses."
              className="shadow-card"
            />
          </div>
          
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center animate-fade-in-delayed">
            Key Benefits
          </h2>
          
          <div className="flex justify-end float-animation mr-28">
            <BenefitCard
              icon={IncreaseIcon}
              title="Scalable for Entrepreneurs,"
              subtitle="SMEs, and Enterprises."
              className="shadow-card"
            />
          </div>
        </div>

        {/* Mobile Title */}
        <h2 className="lg:hidden text-2xl font-bold text-foreground text-center mb-6 animate-fade-in-delayed">
          Key Benefits
        </h2>

        {/* Graph - Centered Below */}
        <div className="max-w-xl mx-auto animate-fade-in-delayed-2">
          <AccuracyGraph />
        </div>

        {/* Mobile Cards */}
        <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
          <BenefitCard icon={ShieldIcon} title="Encrypted Data" />
          <BenefitCard
            icon={EnergyIcon}
            title="GDPR Compliance"
            subtitle="global security emphasis"
          />
          <BenefitCard
            icon={MultiCurrencyIcon}
            title="Multi-Currency Support"
            subtitle="for International Businesses."
          />
          <BenefitCard
            icon={IncreaseIcon}
            title="Scalable for Entrepreneurs,"
            subtitle="SMEs, and Enterprises."
          />
        </div>
      </div>
    </section>
  );
};

export default KeyBenefits;
