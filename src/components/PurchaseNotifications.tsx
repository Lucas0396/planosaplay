import { useEffect, useState } from "react";
import { CircleCheck } from "lucide-react";

const NAMES = [
  "João", "Maria", "Ricardo", "Ana", "Pedro", "Juliana", "Carlos", "Fernanda", "Lucas", "Camila",
  "Rafael", "Beatriz", "Marcos", "Larissa", "Bruno", "Patrícia", "Thiago", "Aline", "Felipe", "Vanessa",
  "Gustavo", "Renata", "Diego", "Tatiane", "André", "Priscila", "Rodrigo", "Simone", "Leandro", "Daniela",
  "Fábio", "Cristiane", "Eduardo", "Luana", "Vinícius", "Jéssica", "Paulo", "Adriana", "Márcio", "Bianca",
  "Sérgio", "Carla", "Alexandre", "Natália", "Roberto", "Gabriela", "Wesley", "Raquel", "Igor", "Débora",
];
const PLANS = [
  (n: string) => `${n} acabou de assinar o plano BÁSICO.`,
  (n: string) => `${n} assinou o plano PLUS de 3 meses.`,
  (n: string) => `${n} assinou o plano PREMIUM de 6 meses.`,
];
const STORAGE_KEY = "aplay_shown_buyers";
const INTERVAL_MS = 20000;
const VISIBLE_MS = 5000;

export const pickNextName = (all: string[], shown: string[]): string | null => {
  const left = all.filter((n) => !shown.includes(n));
  return left.length ? left[Math.floor(Math.random() * left.length)] : null;
};

const readShown = (): string[] => {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); } catch { return []; }
};

const PurchaseNotifications = () => {
  const [message, setMessage] = useState<string | null>(null);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let planIndex = Math.floor(Math.random() * PLANS.length);
    const timers: number[] = [];
    let stopped = false;

    const show = () => {
      if (stopped) return;
      const shown = readShown();
      const name = pickNextName(NAMES, shown);
      if (!name) { stopped = true; return; }
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...shown, name]));
      planIndex = (planIndex + 1) % PLANS.length;
      setLeaving(false);
      setMessage(PLANS[planIndex](name));
      timers.push(window.setTimeout(() => setLeaving(true), VISIBLE_MS));
      timers.push(window.setTimeout(() => setMessage(null), VISIBLE_MS + 500));
      timers.push(window.setTimeout(show, INTERVAL_MS));
    };

    timers.push(window.setTimeout(show, 6000));
    return () => { stopped = true; timers.forEach(clearTimeout); };
  }, []);

  if (!message) return null;

  return (
    <div
      className={`fixed z-40 left-3 bottom-20 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 max-w-[260px] sm:max-w-xs ${leaving ? "toast-out" : "toast-in"}`}
      role="status"
    >
      <div className="flex items-center gap-2.5 rounded-xl border border-border bg-card/95 backdrop-blur px-3 py-2.5 shadow-lg">
        <CircleCheck className="w-5 h-5 flex-shrink-0 text-primary" />
        <p className="text-xs sm:text-sm text-foreground leading-snug">{message}</p>
      </div>
    </div>
  );
};

export default PurchaseNotifications;
