import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const menuItems = [
  {
    icon: "/figmaAssets/frame-8.svg",
    label: "Dashboard",
    isActive: true,
  },
];

const operationsItems = [
  {
    icon: "/figmaAssets/image.svg",
    label: "My extinguishers",
  },
  {
    icon: "/figmaAssets/wpf-ask-question.svg",
    label: "Service Requests",
  },
  {
    icon: "/figmaAssets/frame-7.svg",
    label: "Inspectors",
  },
  {
    icon: "/figmaAssets/frame.svg",
    label: "My Locations",
  },
  {
    icon: "/figmaAssets/material-symbols-book.svg",
    label: "Reports",
  },
  {
    icon: "/figmaAssets/mdi-cart.svg",
    label: "Shop",
  },
];

const settingsItems = [
  {
    icon: "/figmaAssets/frame-1.svg",
    label: "Settings",
  },
];

export const SidebarMenuSection = (): JSX.Element => {
  return (
    <aside className="w-[277px] h-screen flex flex-col bg-[#0b1739]">
      <header className="h-20 flex items-center border-b border-[#ffffff1a] px-3">
        <img
          className="w-[69px] h-[69px] object-cover"
          alt="FEM Logo"
          src="/figmaAssets/fogo--minimalista-e-simples-silhueta---vetor-ilustra--o-removebg.png"
        />
        <h1 className="[font-family:'Inter',Helvetica] font-normal text-white text-xl tracking-[0] leading-normal">
          FEM
        </h1>
      </header>

      <nav className="flex-1 overflow-y-auto px-3 py-6">
        <div className="space-y-2">
          {menuItems.map((item, index) => (
            <Button
              key={`menu-${index}`}
              variant="ghost"
              className={`w-full h-auto justify-start gap-3 px-3 py-2.5 rounded-lg ${
                item.isActive
                  ? "bg-[#1f2c5c] text-white hover:bg-[#1f2c5c]"
                  : "text-[#cad4e0] hover:bg-[#1f2c5c]/50"
              }`}
            >
              <img className="w-5 h-5" alt={item.label} src={item.icon} />
              <span className="[font-family:'Inter',Helvetica] font-medium text-[13.8px] tracking-[0] leading-5">
                {item.label}
              </span>
            </Button>
          ))}
        </div>

        <div className="mt-6">
          <h2 className="px-3 mb-4 [font-family:'Inter',Helvetica] font-bold text-[#93a2b8] text-[11.9px] tracking-[0.60px] leading-4 uppercase">
            OPERATIONS
          </h2>
          <div className="space-y-2">
            {operationsItems.map((item, index) => (
              <Button
                key={`operations-${index}`}
                variant="ghost"
                className="w-full h-auto justify-start gap-3 px-3 py-2.5 rounded-lg text-[#cad4e0] hover:bg-[#1f2c5c]/50"
              >
                <img className="w-5 h-5" alt={item.label} src={item.icon} />
                <span className="[font-family:'Inter',Helvetica] font-medium text-[13.7px] tracking-[0] leading-5">
                  {item.label}
                </span>
              </Button>
            ))}
          </div>
        </div>

        <div className="mt-6">
          {settingsItems.map((item, index) => (
            <Button
              key={`settings-${index}`}
              variant="ghost"
              className="w-full h-auto justify-start gap-3 px-3 py-2.5 rounded-lg text-[#cad4e0] hover:bg-[#1f2c5c]/50"
            >
              <img className="w-5 h-5" alt={item.label} src={item.icon} />
              <span className="[font-family:'Inter',Helvetica] font-medium text-[13.7px] tracking-[0] leading-5">
                {item.label}
              </span>
            </Button>
          ))}
        </div>
      </nav>

      <footer className="border-t border-[#ffffff1a]">
        <div className="flex items-center gap-3 px-4 py-4">
          <Avatar className="w-9 h-9 border-2 border-[#0b1739]">
            <AvatarImage
              src="/figmaAssets/big-shoes-avatar.png"
              alt="User avatar"
            />
            <AvatarFallback className="bg-[#6266f0] text-white text-[13.5px] [font-family:'Inter',Helvetica] font-normal">
              JD
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="[font-family:'Inter',Helvetica] font-medium text-white text-sm tracking-[0] leading-5">
              Welcome Back
            </span>
            <span className="[font-family:'Inter',Helvetica] font-normal text-[#93a2b8] text-xs tracking-[0] leading-4">
              Usanase
            </span>
          </div>
        </div>
      </footer>
    </aside>
  );
};
