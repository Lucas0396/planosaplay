import { useState } from "react";
import PlanCard, { Plan } from "@/components/PlanCard";
import PaymentModal from "@/components/PaymentModal";

const PLANS: Plan[] = [
  {
    id: "basic",
    name: "BÁSICO",
    duration: "1 mês",
    price: "R$ 25,00",
    screens: 1,
    variant: "basic",
    pixCode: "00020126580014br.gov.bcb.pix0136CHAVE-PIX-BASICO-EXEMPLO520400005303986540525.005802BR5913IPTV SERVICE6008SAOPAULO62070503***6304ABCD",
    qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=PIXBASICO25&color=000000&bgcolor=FFFFFF",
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
    pixCode: "00020126580014br.gov.bcb.pix0136CHAVE-PIX-PLUS-EXEMPLO520400005303986540598.005802BR5913IPTV SERVICE6008SAOPAULO62070503***6304EFGH",
    qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=PIXPLUS98&color=000000&bgcolor=FFFFFF",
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
    pixCode: "00020126580014br.gov.bcb.pix0136CHAVE-PIX-GOLD-EXEMPLO5204000053039865405119.005802BR5913IPTV SERVICE6008SAOPAULO62070503***6304IJKL",
    qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=PIXGOLD119&color=000000&bgcolor=FFFFFF",
  },
];

const Index = () => {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);

  return (
    <div className="min-h-screen bg-background px-4 py-10 sm:py-16">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-10 animate-slide-up">
          <h1 className="font-display text-4xl sm:text-5xl font-black text-foreground tracking-tight">
            Escolha seu plano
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
