import type { CountdownProps } from "./types";

const Countdown = ({ time }: CountdownProps) => {
  const units = [
    { label: "días", value: time.days },
    { label: "horas", value: time.hours },
    { label: "min", value: time.minutes },
    { label: "seg", value: time.seconds },
  ] as const;

  return (
    <div className="mx-auto mt-8 flex w-full max-w-[720px] flex-wrap justify-center gap-3 rounded-[32px] border border-white/10 bg-black/20 px-4 py-4 shadow-[0_20px_80px_-36px_rgba(245,216,75,0.3)] backdrop-blur-md sm:gap-4 sm:px-5">
      {units.map((unit) => (
        <div
          key={unit.label}
          className="min-w-[130px] flex-1 rounded-[24px] border border-white/8 bg-white/[0.04] px-4 py-4"
        >
          <div className="font-mono text-4xl font-semibold leading-none tracking-[-0.04em] text-white tabular-nums sm:text-5xl">
            {unit.value}
          </div>
          <div className="mt-3 text-[11px] uppercase tracking-[0.34em] text-white/45">
            {unit.label}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Countdown;
