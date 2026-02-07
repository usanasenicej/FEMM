import {
  AlertTriangleIcon,
  CheckCheckIcon,
  HomeIcon,
  PlusIcon,
  TruckIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const lifecycleStages = [
  {
    number: 1,
    title: "Register",
    description: "Add new extinguisher",
    icon: PlusIcon,
    borderColor: "border-[#ffcc00]",
    iconSrc: "/figmaAssets/mdi-add-bold.svg",
  },
  {
    number: 2,
    title: "Assign",
    description: "To client",
    icon: TruckIcon,
    borderColor: "border-[#1d9230]",
    iconSrc: "/figmaAssets/mynaui-truck-solid.svg",
  },
  {
    number: 3,
    title: "Fill",
    description: "Charge/Refill",
    icon: HomeIcon,
    borderColor: "border-[#0e43fb]",
    iconSrc: "/figmaAssets/lsicon-house-filled.svg",
  },
  {
    number: 4,
    title: "Inspect",
    description: "Annual inspection",
    icon: CheckCheckIcon,
    borderColor: "border-[#9255fd]",
    iconSrc: "/figmaAssets/hugeicons-tick-double-04.svg",
  },
  {
    number: 5,
    title: "Retire",
    description: "End of life",
    icon: AlertTriangleIcon,
    borderColor: "border-[#f65659]",
    iconSrc: "/figmaAssets/ci-warning.svg",
  },
];

export const ExtinguisherLifecycleSection = (): JSX.Element => {
  return (
    <Card className="w-full bg-surfacewhite rounded-lg overflow-hidden shadow-drop-shadow">
      <CardContent className="p-7">
        <h2 className="font-title-h6 font-[number:var(--title-h6-font-weight)] text-black text-[length:var(--title-h6-font-size)] tracking-[var(--title-h6-letter-spacing)] leading-[var(--title-h6-line-height)] [font-style:var(--title-h6-font-style)] mb-2">
          Extinguisher Lifecycle
        </h2>
        <p className="font-title-h6 font-[number:var(--title-h6-font-weight)] text-[#b1b1b1] text-[length:var(--title-h6-font-size)] tracking-[var(--title-h6-letter-spacing)] leading-[var(--title-h6-line-height)] [font-style:var(--title-h6-font-style)] mb-8">
          Typical flow from registration to retirement
        </p>

        <div className="flex items-start justify-between gap-4">
          {lifecycleStages.map((stage, index) => (
            <div key={stage.number} className="flex items-start gap-4">
              <div className="flex flex-col items-center">
                <div
                  className={`w-[50px] h-[50px] bg-white rounded-full border border-solid ${stage.borderColor} flex items-center justify-center`}
                >
                  <img
                    className="w-6 h-6"
                    alt={stage.title}
                    src={stage.iconSrc}
                  />
                </div>
                <div className="mt-3 text-center">
                  <p className="font-title-h6 font-[number:var(--title-h6-font-weight)] text-black text-[length:var(--title-h6-font-size)] tracking-[var(--title-h6-letter-spacing)] leading-[var(--title-h6-line-height)] whitespace-nowrap [font-style:var(--title-h6-font-style)] mb-1">
                    {stage.number}. {stage.title}
                  </p>
                  <p className="[font-family:'Lato',Helvetica] font-medium text-[#00000080] text-xs tracking-[0] leading-[normal] whitespace-nowrap">
                    {stage.description}
                  </p>
                </div>
              </div>
              {index < lifecycleStages.length - 1 && (
                <div className="flex items-center pt-6">
                  <img
                    className="w-[77px] h-[3px]"
                    alt="Line"
                    src="/figmaAssets/line-49.svg"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
