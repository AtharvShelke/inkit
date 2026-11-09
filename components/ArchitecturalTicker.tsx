'use client';

interface ArchitecturalTickerProps {
  items: string[];
}

export function ArchitecturalTicker({ items }: ArchitecturalTickerProps) {
  return (
    <div 
      aria-label="Enterprise Capabilities Ticker"
      className="relative w-full overflow-hidden py-3 bg-[#f5f4f0] border-y border-black/[0.06] select-none"
    >
      <div className="flex w-max animate-ticker space-x-10">
        {[...items, ...items, ...items].map((item, idx) => (
          <div key={idx} className="flex items-center space-x-3.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00a397]" />
            <span className="text-xs sm:text-sm font-sans font-semibold tracking-normal text-slate-800">
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

