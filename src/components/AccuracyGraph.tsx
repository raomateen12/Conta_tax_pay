const AccuracyGraph = () => {
  return (
    <div className="bg-white/30 backdrop-blur-lg border border-white/50 rounded-3xl px-8 py-6 w-[550px] mx-auto shadow-lg">
      <h3 className="text-lg font-normal text-foreground text-center mb-8">
        Precision You Can Trust - Quick Setup in 2 Minutes
      </h3>

      <div className="relative h-[160px]">
        <div className="absolute left-1/2 -translate-x-2/3 top-4 bg-white border border-blue-100 rounded-xl px-5 py-2.5 text-base font-medium text-primary shadow-md z-10">
          99.9% accuracy
        </div>

        <svg
          viewBox="0 0 500 140"
          className="w-full h-full absolute inset-0"
          preserveAspectRatio="none"
        >
          <path
            d="M0 140
               C20 136, 40 134, 50 126
               S60 130, 70 123
               C80 120, 90 118, 100 110
               S110 114, 120 106
               C130 184, 140 102, 150 98
               S160 103, 170 95
               C180 92, 190 90, 200 85
               S210 88, 220 82
               C230 98, 240 76, 250 70
               S260 73, 270 68
               C280 64, 290 62, 300 58
               S310 60, 320 55
               C330 81, 340 48, 350 45
               S360 47, 370 42
               C380 38, 390 35, 400 32
               S410 34, 420 30
               C430 126, 440 24, 450 20
               S460 22, 470 18
               C480 14, 490 10, 500 5"
            fill="none"
            stroke="#7BA3D1"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.85"
          />

          {/* Red/Coral line - follows similar pattern with smooth curves */}
          <path
            d="M0 140
               C20 137, 40 135, 50 128
               S60 102, 70 125
               C80 142, 90 120, 100 112
               S110 126, 120 108
               C130 106, 140 104, 150 100
               S160 106, 170 97
               C180 106, 170 92, 200 87
               S210 70, 220 44
               C230 80, 240 78, 250 72
               S260 75, 270 70
               C280 66, 290 64, 300 60
               S310 62, 320 57
               C330 53, 340 50, 350 47
               S360 49, 370 44
               C380 40, 390 37, 400 34
               S410 36, 420 32
               C430 126, 440 24, 450 20
               S460 14, 440 0
               C480 16, 490 12, 500 8"
            fill="none"
            stroke="#E88B8B"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.9"
          />
        </svg>
      </div>
    </div>
  );
};

export default AccuracyGraph;
