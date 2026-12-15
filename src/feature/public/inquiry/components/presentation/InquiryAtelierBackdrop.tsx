export default function InquiryAtelierBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <svg viewBox="0 0 400 400" className="absolute -left-12 -top-5 w-[350px] -rotate-12 text-[#715131]/15 blur-[5px] sm:w-[440px]">
        <path d="M0 10 Q170 115 320 360" fill="none" stroke="currentColor" strokeWidth="6" />
        {[0, 1, 2, 3, 4, 5].map(i => (
          <g key={i} transform={`translate(${35 + i * 42} ${40 + i * 49}) rotate(-32)`}>
            <ellipse cx="-28" cy="-4" rx="48" ry="13" fill="currentColor" />
            <ellipse cx="32" cy="20" rx="48" ry="13" transform="rotate(50 32 20)" fill="currentColor" />
          </g>
        ))}
      </svg>
      <div className="absolute -right-52 top-[28rem] h-[700px] w-[380px] rotate-[25deg] rounded-[50%] border border-[#c39b66]/15 bg-[#fff9ef]/25 shadow-[-25px_0_70px_#aa825318]" />
      <div className="absolute -bottom-72 -right-64 size-[650px] rounded-full bg-[#81152a]/5 blur-3xl" />
    </div>
  );
}
