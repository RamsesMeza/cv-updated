import TechIcon from "./TechIcon";
import type { TechBackgroundProps } from "./types";

const TechBackground = ({
  items,
  mousePosition,
  interactionEnabled,
}: TechBackgroundProps) => {
  return (
    <div
      aria-hidden="true"
      className="mask-radial-faded absolute inset-0 z-10 flex flex-wrap content-center justify-center gap-3 overflow-hidden px-[2.5%] py-[3%] pointer-events-none sm:gap-4 md:gap-[3.4vw]"
    >
      {items.map((item) => (
        <TechIcon
          key={item.id}
          item={item}
          mousePosition={mousePosition}
          interactionEnabled={interactionEnabled}
        />
      ))}
    </div>
  );
};

export default TechBackground;
