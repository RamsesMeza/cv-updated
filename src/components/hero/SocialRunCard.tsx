import type { SocialRunCardProps } from "./types";

const SocialRunCard = ({
  title,
  location,
  dateLabel,
  description,
  attendeesLabel,
  buttonLabel,
}: SocialRunCardProps) => {
  return (
    <div className="hero-card-sheen mx-auto mt-8 w-full max-w-[760px] overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.055] p-5 text-left shadow-[0_32px_120px_-56px_rgba(245,216,75,0.32)] backdrop-blur-md sm:p-6">
      <div className="relative z-[1] flex flex-col gap-5 sm:gap-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center rounded-full border border-[#f5d84b]/20 bg-[#f5d84b]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#f5d84b]">
            Community Event
          </span>
          <span className="text-xs font-medium uppercase tracking-[0.28em] text-white/40">
            Running + networking
          </span>
        </div>

        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[520px]">
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-white sm:text-[2rem]">
              {title}
            </h2>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-white/68">
              <span>{location}</span>
              <span className="hidden h-1 w-1 rounded-full bg-white/20 sm:inline-block" />
              <span>{dateLabel}</span>
            </div>
            <p className="mt-4 max-w-[48ch] text-[15px] leading-7 text-white/70">
              {description}
            </p>
          </div>

          <button
            type="button"
            className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-[#f5d84b] px-6 py-3 text-sm font-semibold text-[#0b1020] transition duration-300 hover:bg-[#ffe470] hover:shadow-[0_12px_40px_rgba(245,216,75,0.32)]"
          >
            {buttonLabel}
          </button>
        </div>

        <div className="flex items-center gap-3 text-sm text-white/60">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-[#f5d84b]">
            5K
          </span>
          <span>{attendeesLabel}</span>
        </div>
      </div>
    </div>
  );
};

export default SocialRunCard;
