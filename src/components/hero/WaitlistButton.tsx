import type { WaitlistButtonProps } from "./types";

const WaitlistButton = ({ label }: WaitlistButtonProps) => {
  return (
    <button
      type="button"
      className="group mt-5 inline-flex items-center justify-center rounded-full border border-white/12 bg-white/[0.04] px-6 py-3 text-sm font-medium text-white/88 transition duration-300 hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
    >
      <span>{label}</span>
      <span className="ml-3 text-[#f5d84b] transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </button>
  );
};

export default WaitlistButton;
