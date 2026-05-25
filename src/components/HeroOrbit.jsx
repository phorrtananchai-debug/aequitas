function HeroOrbit() {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[28rem] items-center justify-center">
      <div className="absolute inset-[11%] rounded-full border border-[#b9cdc6]/60" />
      <div className="absolute inset-[24%] rounded-full border border-dashed border-[#cbd8d3]" />
      <div className="absolute left-[8%] top-[26%] rounded-full border border-white/70 bg-white/85 px-4 py-3 shadow-lg backdrop-blur">
        <p className="text-[0.65rem] uppercase tracking-[0.28em] text-[#7d938d]">
          Capital
        </p>
        <p className="mt-1 text-lg font-semibold text-[#15343d]">$250k</p>
      </div>
      <div className="absolute bottom-[14%] right-[6%] rounded-full border border-white/70 bg-white/85 px-4 py-3 shadow-lg backdrop-blur">
        <p className="text-[0.65rem] uppercase tracking-[0.28em] text-[#7d938d]">
          Clarity
        </p>
        <p className="mt-1 text-lg font-semibold text-[#15343d]">Weekly</p>
      </div>
      <div className="relative h-[56%] w-[56%] rounded-full border border-white/70 bg-[radial-gradient(circle_at_top,_rgba(249,251,249,0.98),_rgba(225,235,230,0.88)_58%,_rgba(201,216,210,0.8))] shadow-[0_28px_90px_rgba(18,37,41,0.18)]">
        <div className="absolute inset-[13%] rounded-full border border-white/80" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#6d857f]">
            Aequitas
          </p>
          <p className="mt-4 max-w-[10rem] font-serif-display text-5xl leading-none text-[#15343d]">
            Calm
          </p>
          <p className="mt-2 text-sm tracking-[0.22em] text-[#5d7770]">
            premium finance
          </p>
        </div>
      </div>
    </div>
  )
}

export default HeroOrbit
