import { useEffect, useRef, useState, type RefObject } from "react";
import type { ContainerBounds, MousePosition } from "../types";

interface UseMouseProximityResult {
  mousePosition: MousePosition;
  containerBounds: ContainerBounds;
  interactionEnabled: boolean;
}

export const useMouseProximity = (
  containerRef: RefObject<HTMLDivElement | null>,
): UseMouseProximityResult => {
  const frameRef = useRef<number | null>(null);
  const [mousePosition, setMousePosition] = useState<MousePosition>({
    x: 0,
    y: 0,
    active: false,
  });
  const [containerBounds, setContainerBounds] = useState<ContainerBounds>({
    width: 0,
    height: 0,
  });
  const [interactionEnabled, setInteractionEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const finePointerQuery = window.matchMedia("(pointer: fine)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateInteraction = (): void => {
      setInteractionEnabled(
        finePointerQuery.matches && !reducedMotionQuery.matches && window.innerWidth >= 768,
      );
    };

    updateInteraction();
    window.addEventListener("resize", updateInteraction);

    finePointerQuery.addEventListener("change", updateInteraction);
    reducedMotionQuery.addEventListener("change", updateInteraction);

    return () => {
      window.removeEventListener("resize", updateInteraction);

      finePointerQuery.removeEventListener("change", updateInteraction);
      reducedMotionQuery.removeEventListener("change", updateInteraction);
    };
  }, []);

  useEffect(() => {
    const node = containerRef.current;

    if (!node) {
      return;
    }

    const updateBounds = (): void => {
      const rect = node.getBoundingClientRect();
      setContainerBounds({
        width: rect.width,
        height: rect.height,
      });
    };

    const schedulePointerUpdate = (clientX: number, clientY: number): void => {
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }

      frameRef.current = window.requestAnimationFrame(() => {
        const rect = node.getBoundingClientRect();
        setContainerBounds({
          width: rect.width,
          height: rect.height,
        });
        setMousePosition({
          x: clientX - rect.left,
          y: clientY - rect.top,
          active: true,
        });
        frameRef.current = null;
      });
    };

    const handlePointerMove = (event: PointerEvent): void => {
      const rect = node.getBoundingClientRect();
      const isInside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      if (!isInside) {
        setMousePosition((current) =>
          current.active
            ? {
                ...current,
                active: false,
              }
            : current,
        );
        return;
      }

      schedulePointerUpdate(event.clientX, event.clientY);
    };

    const handleWindowLeave = (): void => {
      setMousePosition((current) => ({
        ...current,
        active: false,
      }));
    };

    updateBounds();

    let resizeObserver: ResizeObserver | null = null;

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        updateBounds();
      });
      resizeObserver.observe(node);
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handleWindowLeave);

    return () => {
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }

      resizeObserver?.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handleWindowLeave);
    };
  }, [containerRef]);

  return {
    mousePosition,
    containerBounds,
    interactionEnabled,
  };
};
