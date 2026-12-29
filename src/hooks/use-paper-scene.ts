import { useEffect, useState, type RefObject } from "react";
import type { Messages } from "@/messages/en";
import { createPaperScene } from "./paper-scene";

const pullDistance = 0.55;

export function usePaperScene(
  frame: RefObject<HTMLElement | null>,
  canvas: RefObject<HTMLCanvasElement | null>,
  notes: Messages["hero"]["notes"],
) {
  const [isWide, setIsWide] = useState<boolean>();
  const [isMotionAllowed, setIsMotionAllowed] = useState(false);

  useEffect(() => {
    const wideScreen = window.matchMedia("(width >= 64rem)");
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const update = () => {
      setIsWide(wideScreen.matches);
      setIsMotionAllowed(motion.matches);
    };
    update();
    wideScreen.addEventListener("change", update);
    motion.addEventListener("change", update);
    return () => {
      wideScreen.removeEventListener("change", update);
      motion.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const frameNode = frame.current;
    const canvasNode = canvas.current;
    if (!frameNode || !canvasNode || isWide === undefined || !isMotionAllowed) return;

    let isStopped = false;
    let request = 0;
    let startedAt = 0;
    let cleanScene = () => {};
    const target: [number, number] = [0, 0];
    const pointer: [number, number] = [0, 0];

    function trackPointer(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      target[0] = (event.clientX / window.innerWidth) * 2 - 1;
      target[1] = (event.clientY / window.innerHeight) * 2 - 1;
    }

    function showStill() {
      cancelAnimationFrame(request);
      isStopped = true;
      frameNode!.dataset.still = "";
    }

    window.addEventListener("pointermove", trackPointer, { passive: true });
    canvasNode.addEventListener("webglcontextlost", showStill);

    let observer: IntersectionObserver | undefined;

    createPaperScene(canvasNode, notes, isWide)
      .then((scene) => {
        if (!scene) return showStill();
        if (isStopped) return scene.destroy();
        cleanScene = scene.destroy;
        delete frameNode.dataset.still;

        function render(now: number) {
          startedAt ||= now;
          pointer[0] += (target[0] - pointer[0]) * 0.06;
          pointer[1] += (target[1] - pointer[1]) * 0.06;
          const swallowed = Math.min(window.scrollY / (window.innerHeight * pullDistance), 1);
          scene!.draw({ milliseconds: now - startedAt, swallowed, pointer });
          request = requestAnimationFrame(render);
        }

        observer = new IntersectionObserver(([entry]) => {
          cancelAnimationFrame(request);
          if (entry.isIntersecting && !isStopped) request = requestAnimationFrame(render);
        });
        observer.observe(frameNode);
      })
      .catch(showStill);

    return () => {
      isStopped = true;
      cancelAnimationFrame(request);
      observer?.disconnect();
      window.removeEventListener("pointermove", trackPointer);
      canvasNode.removeEventListener("webglcontextlost", showStill);
      cleanScene();
    };
  }, [frame, canvas, notes, isWide, isMotionAllowed]);
}
