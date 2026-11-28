import React from 'react';

interface AdSlotProps {
  slotId: string;
  variant: 'leaderboard' | 'rectangle';
  label: string;
}

export const AdSlot: React.FC<AdSlotProps> = ({ slotId, variant, label }) => {
  const heightClass = variant === 'leaderboard' ? 'min-h-[96px]' : 'min-h-[140px] sm:min-h-[120px]';

  return (
    <aside
      aria-label={label}
      className={`no-print w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-3 flex flex-col items-center justify-center ${heightClass}`}
      data-medianet-slot={slotId}
    >
      {/* Media.net Ad Container: Insert your Media.net mntag / ad unit script targeting data-medianet-slot here */}
      <span className="text-[11px] font-medium tracking-wider text-slate-400 uppercase mb-1">
        {label}
      </span>
      <div
        id={`medianet-${slotId}`}
        className="w-full max-w-[728px] min-h-[60px] flex items-center justify-center text-xs text-slate-400"
      >
        {/* Media.net responsive slot ({slotId}) */}
      </div>
    </aside>
  );
};
