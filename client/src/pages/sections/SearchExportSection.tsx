import { DownloadIcon, SearchIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const SearchExportSection = (): JSX.Element => {
  return (
    <section className="relative w-full">
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-[288px]">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-scalegray-400" />
          <Input
            type="text"
            placeholder="SearchIcon by Extinguisher ID..."
            className="h-[42px] pl-11 pr-4 bg-[#ffffffcc] border-[#d1d4db] rounded-xl [font-family:'Outfit',Helvetica] font-medium text-[#a9a9a9] text-[14.2px]"
          />
        </div>

        <Select>
          <SelectTrigger className="w-44 h-[42px] bg-[#ffffffcc] border-[#d1d4db] rounded-xl">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="option1">Option 1</SelectItem>
            <SelectItem value="option2">Option 2</SelectItem>
          </SelectContent>
        </Select>

        <Select>
          <SelectTrigger className="w-36 h-[42px] bg-[#ffffffcc] border-[#d1d4db] rounded-xl">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="option1">Option 1</SelectItem>
            <SelectItem value="option2">Option 2</SelectItem>
          </SelectContent>
        </Select>

        <Button className="h-auto ml-auto px-[45px] py-2.5 bg-[#0b1739] hover:bg-[#0b1739]/90 rounded-xl border border-[#d1d4db] shadow-[0px_1px_2px_#0000000d]">
          <DownloadIcon className="w-2.5 h-4 mr-2.5" />
          <span className="[font-family:'Outfit',Helvetica] font-bold text-white text-[13.5px]">
            Export
          </span>
        </Button>
      </div>
    </section>
  );
};
