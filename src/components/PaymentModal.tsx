import { useState, useEffect, useCallback } from "react";

interface PaymentModalProps {
  plan: {
    name: string;
    duration: string;
    price: string;
    pixCode: string;
    qrCodeUrl: string;
  } | null;
  onClose: () => void;
}

const PaymentModal = ({ plan, onClose }: PaymentModalProps) => {
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!plan) return;
    setTimeLeft(600);
    setCopied(false);
  }, [plan]);

  useEffect(() => {
    if (!plan || timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [plan, timeLeft]);

  const handleCopy = useCallback(() => {
    if (!plan) return;
    navigator.clipboard.writeText(plan.pixCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [plan]);

  if (!plan) return null;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = (timeLeft / 600) * 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
      <div
        className="relative w-full max-w-md rounded-2xl border border-border bg-card p-6 animate-slide-up"
        style={{ animationDelay: "0s" }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-muted-foreground hover:text-foreground transition-colors text-xl"
        >
          ✕
        </button>

        <h2 className="font-display text-2xl font-bold text-foreground text-center mb-1">
          Pagamento via Pix
        </h2>
        <p className="text-muted-foreground text-center text-sm mb-5">
          Plano {plan.name} · {plan.duration} · <span className="text-primary font-semibold">{plan.price}</span>
        </p>

        {/* QR Code */}
        <div className="flex justify-center mb-5">
          <div className="rounded-xl bg-foreground p-3">
            <img
              src={plan.qrCodeUrl}
              alt="QR Code Pix"
              className="w-48 h-48"
            />
          </div>
        </div>

        {/* Copy Pix */}
        <button
          onClick={handleCopy}
          className="w-full rounded-xl bg-primary py-3.5 font-bold text-primary-foreground text-sm uppercase tracking-wider transition-all hover:brightness-110 active:scale-[0.98]"
        >
          {copied ? "✅ Código Copiado!" : "📋 Copiar código Pix"}
        </button>

        {/* Timer */}
        <div className="mt-5">
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-1.5">
            <span>Tempo restante</span>
            <span className={`font-mono font-bold text-sm ${timeLeft < 120 ? "text-destructive" : "text-primary"}`}>
              {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-1000 ${timeLeft < 120 ? "bg-destructive" : "bg-primary"}`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Message */}
        <p className="mt-5 text-center text-xs text-muted-foreground leading-relaxed">
          Após realizar o pagamento, envie o comprovante no{" "}
          <span className="text-primary font-semibold">WhatsApp</span> para liberar seu acesso.
        </p>
      </div>
    </div>
  );
};

export default PaymentModal;
