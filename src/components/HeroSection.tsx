import { Button } from "@/components/ui/button";
import { Lock, Shield, Euro, TrendingUp } from "lucide-react";
import BenefitCard from "./BenefitCard";
import AccuracyGraph from "./AccuracyGraph";

const HeroSection = () => {
  return (
    <section className="relative pt-32 lg:pt-40 pb-8 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-full mx-auto text-center animate-fade-in">
          <h1 className="text-3xl md:text-4xl lg:text-6xl font-semibold text-foreground leading-tight mb-6">
            Modern Accounting, Automated
            <br className="hidden md:block" />
            and Ready for the World
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-6xl mx-auto pt-14 mb-14 leading-relaxed">
            Contataxpay is your digital platform for seamless accounting in all
            European and non-European countries. From Germany to Moldova and
            beyond, automate invoices, track finances, and stay compliant, now
            available in 50+ countries with core features free for everyone.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* Primary Button */}
            <button className="min-w-[180px] px-6 py-3 text-white bg-blue-600 hover:bg-blue-700 rounded-lg text-lg font-medium transition">
              Register for Free
            </button>

            {/* Soft Shadow Button (No border, transparent, Figma style) */}
            <button
              style={{
                boxShadow: "1px 3px 12px rgba(0, 0, 250,0.7)",
              }}
              className="min-w-[180px] px-6 py-3 rounded-lg text-lg font-medium 
             bg-white dark:bg-gray-900
             text-gray-800 dark:text-gray-200
             border border-transparent
             hover:bg-black/5 dark:hover:bg-white/10
             transition"
            >
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
