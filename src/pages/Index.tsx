import { useState } from "react";
import PlanCard, { Plan } from "@/components/PlanCard";
import PaymentModal from "@/components/PaymentModal";
import iptvLogo from "@/assets/iptv-logo.jpg";
import qrBasico from "@/assets/qr-basico.jpg";
import qrPlus from "@/assets/qr-plus.jpg";
import qrGold from "@/assets/qr-gold.jpg";

const PLANS: Plan[] = [
  {
    id: "basic",
    name: "BÁSICO",
    duration: "1 mês",
    price: "R$ 25,00",
    screens: 1,
    variant: "basic",
    pixCode: "00020126330014br.gov.bcb.pix011140487490304520400005303986540525.005802BR5914EDMILSON SILVA6009SAO PAULO62070503***6304E5ED",
    qrCodeUrl: qrBasico,
  },
  {
    id: "plus",
    name: "PLUS",
    duration: "3 meses",
    price: "R$ 98,00",
    oldPrice: "R$ 119,00",
    screens: 2,
    variant: "plus",
    badge: "MELHOR PLANO",
    pixCode: "00020126330014br.gov.bcb.pix011140487490304520400005303986540598.005802BR5914EDMILSON SILVA6009SAO PAULO62070503***630492CF",
    qrCodeUrl: qrPlus,
  },
  {
    id: "gold",
    name: "GOLD",
    duration: "3 meses",
    price: "R$ 119,00",
    oldPrice: "R$ 141,00",
    screens: 3,
    variant: "gold",
    badge: "MAIS VENDIDO",
    pixCode: "00020126330014br.gov.bcb.pix0111404874903045204000053039865406119.005802BR5914EDMILSON SILVA6009SAO PAULO62070503***63042C49",
    qrCodeUrl: qrGold,
  },
];

const Index = () => {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);

  return (
    <div className="min-h-screen bg-background px-4 py-10 sm:py-16">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-10 animate-slide-up">
          <img src={iptvLogo} alt="IPTV" className="mx-auto w-20 h-20 rounded-xl mb-4" />
          <h1 className="font-display text-2xl sm:text-3xl font-black text-foreground tracking-tight">
            Escolha seu plano IPTV
          </h1>
          <p className="mt-3 text-muted-foreground text-base sm:text-lg">
            Canais ao vivo, filmes e séries em Full HD e 4K.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {PLANS.map((plan, i) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              onSelect={setSelectedPlan}
              delay={i * 150}
            />
          ))}
        </div>
      </div>

      {/* Cover Lovable badge */}
      <div className="fixed bottom-0 right-0 z-[99999] text-2xl leading-none cursor-default select-none bg-background px-3 py-1.5" style={{ pointerEvents: 'auto' }}>🤖</div>

      {/* Payment Modal */}
      <PaymentModal
        plan={
          selectedPlan
            ? {
                name: selectedPlan.name,
                duration: selectedPlan.duration,
                price: selectedPlan.price,
                pixCode: selectedPlan.pixCode,
                qrCodeUrl: selectedPlan.qrCodeUrl,
              }
            : null
        }
        onClose={() => setSelectedPlan(null)}
      />
    </div>
  );
};

export default Index;
