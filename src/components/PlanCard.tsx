import { CircleCheck } from "lucide-react";

const CheckIcon = ({ variant }: { variant: string }) => {
  const color = variant === "gold" ? "text-amber-900" : variant === "plus" ? "text-green-900" : "text-primary";
  return <CircleCheck className={`w-4 h-4 flex-shrink-0 ${color}`} />;
};

interface PlanBadgeProps {
  text: string;
  variant: "plus" | "gold";
}

const PlanBadge = ({ text, variant }: PlanBadgeProps) => {
  const textColor = variant === "gold" ? "text-plan-gold" : "text-primary";
  return (
    <div className="absolute -top-0 left-0 right-0 flex justify-center">
      <div className={`bg-background border border-border rounded-b-xl px-5 py-1.5 font-display text-xs font-bold uppercase tracking-widest ${textColor}`}>
        {text}
      </div>
    </div>
  );
};

export interface Plan {
  id: string;
  name: string;
  duration: string;
  price: string;
  oldPrice?: string;
  screens: number;
  variant: "basic" | "plus" | "gold";
  badge?: string;
  pixCode: string;
  qrCodeUrl: string;
}

interface PlanCardProps {
  plan: Plan;
  onSelect: (plan: Plan) => void;
  delay: number;
}

const PlanCard = ({ plan, onSelect, delay }: PlanCardProps) => {
  const variantStyles = {
    basic: "bg-card border-border hover:border-muted-foreground/30",
    plus: "bg-plan-plus-dark border-plan-plus/40 glow-green hover:border-plan-plus/70",
    gold: "bg-plan-gold-dark border-plan-gold/40 glow-gold hover:border-plan-gold/70",
  };

  const buttonStyles = {
    basic: "bg-secondary text-foreground hover:bg-secondary/80",
    plus: "bg-background text-primary font-bold hover:bg-background/90",
    gold: "bg-background text-plan-gold font-bold hover:bg-background/90",
  };

  const priceColor = {
    basic: "text-foreground",
    plus: "text-gray-900",
    gold: "text-gray-900",
  };

  const titleColor = {
    basic: "text-foreground",
    plus: "text-gray-900",
    gold: "text-gray-900",
  };

  const benefitColor = {
    basic: "text-muted-foreground",
    plus: "text-gray-800",
    gold: "text-gray-800",
  };

  const screenEmojis = Array(plan.screens).fill("📺").join("");
  const boldClass = plan.variant !== "basic" ? "font-bold" : "";

  return (
    <div
      className={`relative rounded-2xl border p-6 pt-8 transition-all duration-300 ${variantStyles[plan.variant]} ${plan.variant === "gold" ? "card-pulse-gold" : plan.variant === "plus" ? "card-pulse-plus" : "animate-slide-up"}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {plan.badge && (
        <PlanBadge text={plan.badge} variant={plan.variant as "plus" | "gold"} />
      )}

      <h3 className={`font-display text-xl font-black tracking-tight ${titleColor[plan.variant]} mt-2 text-center`}>
        {plan.name}
      </h3>
      <p className={`mt-1 ${benefitColor[plan.variant]} text-center ${plan.variant !== "basic" ? "text-base font-extrabold" : "text-sm"}`}>{plan.duration}</p>

      <div className="my-4 text-center">
        {plan.oldPrice && (
          <p className={`text-sm line-through ${benefitColor[plan.variant]} ${boldClass}`}>
            {plan.oldPrice}
          </p>
        )}
        <p className={`text-3xl font-black font-display ${priceColor[plan.variant]}`}>
          {plan.oldPrice ? <><span className="text-lg font-bold">POR </span>{plan.price}</> : plan.price}
        </p>
      </div>

      <ul className={`space-y-2.5 text-sm mb-6 ${benefitColor[plan.variant]} ${boldClass}`}>
        <li className="flex items-center gap-2"><CheckIcon variant={plan.variant} /> {screenEmojis} {plan.screens} Tela{plan.screens > 1 ? "s" : ""}</li>
        <li className="flex items-center gap-2"><CheckIcon variant={plan.variant} /> Canais ao vivo + Filmes + Séries</li>
        <li className="flex items-center gap-2"><CheckIcon variant={plan.variant} /> Qualidade Full HD & 4K</li>
        <li className="flex items-center gap-2"><CheckIcon variant={plan.variant} /> Suporte exclusivo 24/7</li>
        <li className="flex items-center gap-2"><CheckIcon variant={plan.variant} /> Conteúdo adulto (Opcional)</li>
      </ul>

      <button
        onClick={() => onSelect(plan)}
        className={`w-full rounded-xl py-3.5 text-sm font-bold uppercase tracking-wider transition-all active:scale-[0.97] ${buttonStyles[plan.variant]} ${plan.variant === "plus" ? "btn-pulse-green" : plan.variant === "gold" ? "btn-pulse-gold" : ""}`}
      >
        ESCOLHER PLANO
      </button>
    </div>
  );
};

export default PlanCard;
