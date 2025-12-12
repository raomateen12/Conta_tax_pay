import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import KeyBenefits from '@/components/KeyBenefits';

export default function HomePage() {
  return (
    <div className="min-h-screen gradient-bg">
      <Navbar />
      <main className="relative">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">

          {/* Wide Gradient Blob */}
          <svg
            className="absolute -left-10 top-1/2 -translate-y-1/2 w-[400px] h-[200px]"
            viewBox="0 0 400 200"
            preserveAspectRatio="xMinYMid meet"
          >
            <defs>
              <filter id="blurEffect" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="20" />
              </filter>

              <linearGradient id="wideGradient1" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="rgba(191,219,254,0.6)" />
                <stop offset="25%" stopColor="rgba(147,197,253,0.5)" />
                <stop offset="50%" stopColor="rgba(96,165,250,0.45)" />
                <stop offset="75%" stopColor="rgba(59,130,246,0.35)" />
                <stop offset="100%" stopColor="rgba(37,99,235,0.2)" />
              </linearGradient>

              <radialGradient id="circleGradient1" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(191,219,254,0.7)" />
                <stop offset="100%" stopColor="rgba(147,197,253,0.2)" />
              </radialGradient>

              <radialGradient id="circleGradient2" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(96,165,250,0.65)" />
                <stop offset="100%" stopColor="rgba(59,130,246,0.15)" />
              </radialGradient>

              <radialGradient id="circleGradient3" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(147,197,253,0.6)" />
                <stop offset="100%" stopColor="rgba(96,165,250,0.1)" />
              </radialGradient>
            </defs>

            <ellipse
              cx="200"
              cy="100"
              rx="180"
              ry="80"
              fill="url(#wideGradient1)"
              filter="url(#blurEffect)"
              opacity="0.9"
            />

            <circle cx="80" cy="100" r="50" fill="url(#circleGradient1)" filter="url(#blurEffect)" opacity="0.8" />
            <circle cx="200" cy="90" r="55" fill="url(#circleGradient2)" filter="url(#blurEffect)" opacity="0.75" />
            <circle cx="280" cy="105" r="45" fill="url(#circleGradient3)" filter="url(#blurEffect)" opacity="0.7" />
          </svg>

          {/* Large Pentagon */}
          <svg
            className="absolute -top-40 left-1/2 -translate-x-1/2 w-full h-[130%]"
            viewBox="0 0 1400 1000"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <filter id="blurStroke1" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" />
              </filter>
              <linearGradient id="pentagonGradient1" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(209,213,219,0.4)" />
                <stop offset="100%" stopColor="rgba(229,231,235,0.3)" />
              </linearGradient>
            </defs>

            {/* Base outline (1.5x thicker) */}
            <polygon
              points="700,20 1450,320 1100,850 300,850 -50,320"
              fill="none"
              stroke="url(#pentagonGradient1)"
              strokeWidth="3.5"
              opacity="0.7"
              filter="url(#blurStroke1)"
            />

            {/* Left & Right bold edges (3× thick) */}
            <polyline
              points="700,20 -50,320 300,850"
              fill="none"
              stroke="url(#pentagonGradient1)"
              strokeWidth="7"
              opacity="0.8"
              filter="url(#blurStroke1)"
            />

            <polyline
              points="700,20 1450,320 1100,850"
              fill="none"
              stroke="url(#pentagonGradient1)"
              strokeWidth="7"
              opacity="0.8"
              filter="url(#blurStroke1)"
            />
          </svg>

          {/* Inner Pentagon */}
          <svg
            className="absolute -top-40 left-1/2 -translate-x-1/2 w-full h-[130%]"
            viewBox="0 0 1400 1000"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <filter id="blurStroke2" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" />
              </filter>
              <linearGradient id="pentagonGradient2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(209,213,219,0.35)" />
                <stop offset="100%" stopColor="rgba(229,231,235,0.25)" />
              </linearGradient>
            </defs>

            {/* Base outline (1.5x thicker) */}
            <polygon
              points="700,120 1200,380 1050,810 350,810 200,380"
              fill="none"
              stroke="url(#pentagonGradient2)"
              strokeWidth="3"
              opacity="0.6"
              filter="url(#blurStroke2)"
            />

            {/* Left + Right bold edges (3× thick) */}
            <polyline
              points="700,120 200,380 350,810"
              fill="none"
              stroke="url(#pentagonGradient2)"
              strokeWidth="6"
              opacity="0.7"
              filter="url(#blurStroke2)"
            />

            <polyline
              points="700,120 1200,380 1050,810"
              fill="none"
              stroke="url(#pentagonGradient2)"
              strokeWidth="6"
              opacity="0.7"
              filter="url(#blurStroke2)"
            />
          </svg>
        </div>

        <HeroSection />
        <KeyBenefits />
      </main>
    </div>
  );
}
