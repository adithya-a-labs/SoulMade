import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import Lenis from "lenis";

// Buttery smooth scroll — low duration, organic easing, no conflicts with sticky nav
const lenis = new Lenis({
  duration: 1.15,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutExpo
  smoothWheel: true,
  touchMultiplier: 1.5,
});

function raf(time: number) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

createRoot(document.getElementById("root")!).render(<App />);
