import { useEffect, useRef, useState } from "react";
import { TECH_ICON_SVGS } from "./iconSvgs";
import { getTechIconStyle } from "./utils";
import type { TechIconProps } from "./types";

const TechIcon = ({ item, mousePosition, interactionEnabled }: TechIconProps) => {
  const iconRef = useRef<HTMLDivElement | null>(null);
  const [center, setCenter] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const node = iconRef.current;

    if (!node) {
      return;
    }

    const updateCenter = (): void => {
      setCenter({
        x: node.offsetLeft + node.offsetWidth / 2,
        y: node.offsetTop + node.offsetHeight / 2,
      });
    };

    updateCenter();

    let resizeObserver: ResizeObserver | null = null;
    const parent = node.parentElement;

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        updateCenter();
      });
      resizeObserver.observe(node);

      if (parent) {
        resizeObserver.observe(parent);
      }
    }

    window.addEventListener("resize", updateCenter);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", updateCenter);
    };
  }, []);

  const style = getTechIconStyle(center, mousePosition, interactionEnabled);
  const logoSvg = TECH_ICON_SVGS[item.name];

  return (
    <div
      ref={iconRef}
      className="tech-icon pointer-events-auto flex h-7 w-7 shrink-0 items-center justify-center opacity-[0.04] grayscale transition-all duration-300 ease-out sm:h-8 sm:w-8 md:h-10 md:w-10"
      style={style}
      aria-label={item.label}
    >
      <span
        aria-hidden="true"
        className="block h-[82%] w-[82%]"
        dangerouslySetInnerHTML={{ __html: logoSvg }}
      />
    </div>
  );
};

export default TechIcon;
