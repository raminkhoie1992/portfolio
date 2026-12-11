export default function FloatingPlanet() {
  return (
    <div className="absolute -top-8 -left-8 w-20 h-20 md:w-24 md:h-24 animate-float">
      <div className="relative w-full h-full rounded-full bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-400 shadow-[0_0_40px_rgba(168,85,247,0.6)]">
        {/* Planet texture */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/20 to-transparent" />
        {/* Shadow */}
        <div className="absolute bottom-0 right-0 w-full h-full rounded-full bg-gradient-to-tl from-black/40 to-transparent" />
        {/* Ring */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[30%] border-2 border-cyan-400/40 rounded-full rotate-[-20deg]" />
      </div>
    </div>
  );
}