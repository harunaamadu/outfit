import { TbTruckDelivery } from "react-icons/tb";
import { RiShieldCheckLine } from "react-icons/ri";
import { LuRefreshCcw } from "react-icons/lu";
import { BsHeadset } from "react-icons/bs";

interface Feature {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}

const features: Feature[] = [
  {
    icon: <TbTruckDelivery className="h-5 w-5" strokeWidth={1.4} />,
    title: "FREE SHIPPING",
    subtitle: "On all orders",
  },
  {
    icon: <RiShieldCheckLine className="h-5 w-5" />,
    title: "SECURE PAYMENTS",
    subtitle: "100% protected",
  },
  {
    icon: <LuRefreshCcw className="h-5 w-5" strokeWidth={1.4} />,
    title: "EASY RETURNS",
    subtitle: "30-day return policy",
  },
  {
    icon: <BsHeadset className="h-5 w-5" />,
    title: "CUSTOMER SUPPORT",
    subtitle: "We're here to help",
  },
];

export function FeatureStrip() {
  return (
    <div className="w-full h-full">
      {/* ── MOBILE: snap carousel ──────────────────────────────── */}
      <div className="md:hidden">
        <div
          className="
            flex overflow-x-auto
            snap-x snap-mandatory
            scrollbar-none
            [-ms-overflow-style:none]
            [&::-webkit-scrollbar]:hidden
            p-4 gap-4
          "
        >
          {features.map((feature) => (
            <div
              key={feature.title}
              className="
                snap-center shrink-0
                flex items-center text-start whitespace-nowrap gap-2
                w-[calc(50vw-2.5rem)] p-2
              "
            >
              <div className="flex h-11 min-w-11 items-center justify-center rounded-full border border-[#d9c9b5] bg-[#f7f0e8] text-[#6b5c47]">
                {feature.icon}
              </div>
              <div>
                <p className="text-[10px] font-bold tracking-[0.15em] text-[#2c1f0f] leading-tight">
                  {feature.title}
                </p>
                <p className="text-[11px] text-[#8a7560] mt-0.5 font-light">
                  {feature.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Scroll dots indicator */}
        <div className="flex justify-center gap-1.5 pb-4 text-[11px] text-[#8a7560]">
          ← Swipe →
        </div>
      </div>

      {/* ── DESKTOP: justified single row ─────────────────────── */}
      <div className="hidden md:block px-8 py-4 lg:px-12">
        <div className="mx-auto max-w-6xl flex items-center justify-between">
          {features.map((feature, index) => (
            <div key={feature.title} className="flex items-center">
              <div className="flex items-center gap-3 lg:gap-4">
                <div className="flex h-11 w-11 lg:h-12 lg:w-12 shrink-0 items-center justify-center rounded-full border border-[#d9c9b5] bg-[#f7f0e8] text-[#6b5c47]">
                  {feature.icon}
                </div>
                <div>
                  <p className="text-[10px] lg:text-[11px] font-bold tracking-[0.15em] text-[#2c1f0f] leading-tight">
                    {feature.title}
                  </p>
                  <p className="text-[11px] lg:text-[12px] text-[#8a7560] font-light mt-0.5">
                    {feature.subtitle}
                  </p>
                </div>
              </div>

              {index < features.length - 1 && (
                <div className="mx-6 lg:mx-10 h-8 w-px bg-[#d9c9b5]" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FeatureStrip;