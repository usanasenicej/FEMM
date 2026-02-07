import { SearchIcon, ShoppingCartIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const TopBarSection = (): JSX.Element => {
  return (
    <header className="w-full bg-white py-5 px-6">
      <div className="flex items-center justify-end gap-6">
        <div className="relative flex-1 max-w-[269px]">
          <SearchIcon className="absolute left-[26px] top-1/2 -translate-y-1/2 w-[21px] h-5 text-[#8ba3cb]" />
          <Input
            type="text"
            placeholder="SearchIcon for something"
            className="w-full h-[50px] bg-[#f4f6f9] border-0 rounded-[40px] pl-[63px] pr-4 [font-family:'Inter',Helvetica] font-normal text-[#8ba3cb] text-[15px] placeholder:text-[#8ba3cb]"
          />
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="relative w-[52px] h-[50px] bg-[#f4f6f9] rounded-[26.22px] hover:bg-[#e8eaf0]"
        >
          <img
            className="w-6 h-6"
            alt="Settings"
            src="/figmaAssets/group-3.png"
          />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="relative w-[52px] h-[50px] bg-[#f4f6f9] rounded-[26.22px] hover:bg-[#e8eaf0]"
        >
          <img
            className="w-6 h-6"
            alt="Notification"
            src="/figmaAssets/group-9.png"
          />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="relative w-[52px] h-[50px] bg-[#f4f6f9] rounded-[26.22px] hover:bg-[#e8eaf0]"
        >
          <ShoppingCartIcon className="w-6 h-6 text-gray-600" />
          <Badge className="absolute top-0 right-0 w-auto h-auto p-0 bg-transparent border-0 [font-family:'Inter',Helvetica] font-normal text-red-500 text-[70px] leading-[70px]">
            .
          </Badge>
        </Button>

        <div className="w-[63px] h-[60px]">
          <img
            className="w-full h-full object-cover"
            alt="User avatar"
            src="/figmaAssets/mask-group.png"
          />
        </div>
      </div>
    </header>
  );
};
