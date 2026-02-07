import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const extinguisherData = [
  {
    id: "EXT-2023-001",
    mfgDate: "Mfg: Jan 2022",
    icon: "/figmaAssets/frame-3.svg",
    type: "CO₂ (Carbon Dioxide)",
    capacity: "5kg Capacity",
    location: "Warehouse A",
    locationDetail: "Zone 3, Pillar 4",
    status: "Valid",
    statusBg: "bg-[#dcfbe7]",
    statusColor: "text-[#156434]",
    statusShadow: "shadow-[0px_0px_12px_#21c55e4c]",
    pressureStatus: "Pressure: OK",
    pressureColor: "text-[#15a249]",
    pressureIcon: "/figmaAssets/frame----image.svg",
    pressureBold: true,
    cylinderStatus: "Cylinder: Good",
    cylinderColor: "text-gray-600",
    cylinderBold: false,
    expiryDate: "Dec 31, 2025",
    expiryColor: "text-gray-700",
    expiryBold: true,
    buttonDisabled: false,
    buttonBg: "bg-[#0b1739]",
    buttonShadow:
      "shadow-[0px_2px_4px_-2px_#0000001a,0px_4px_6px_-1px_#0000001a]",
    rowBg: "bg-transparent",
  },
  {
    id: "EXT-2023-045",
    mfgDate: "Mfg: Mar 2021",
    icon: "/figmaAssets/frame-2.svg",
    type: "Dry Powder",
    capacity: "9kg Capacity",
    location: "Factory Floor",
    locationDetail: "Assembly Line 2",
    status: "Needs Refill",
    statusBg: "bg-[#fdf8c3]",
    statusColor: "text-yellow-800",
    statusShadow: "shadow-[0px_0px_12px_#fa923b4c]",
    pressureStatus: "Pressure: Low",
    pressureColor: "text-[#dc2525]",
    pressureIcon: "/figmaAssets/frame----image-1.svg",
    pressureBold: true,
    cylinderStatus: "Cylinder: Good",
    cylinderColor: "text-gray-600",
    cylinderBold: false,
    expiryDate: "Nov 15, 2024",
    expiryColor: "text-gray-700",
    expiryBold: true,
    buttonDisabled: false,
    buttonBg: "bg-[#0b1739]",
    buttonShadow:
      "shadow-[0px_2px_4px_-2px_#0000001a,0px_4px_6px_-1px_#0000001a,0px_0px_0px_4px_#f9cc14,0px_0px_0px_2px_#ffffff]",
    rowBg: "bg-transparent",
  },
  {
    id: "EXT-2020-089",
    mfgDate: "Mfg: Jan 2018",
    icon: "/figmaAssets/frame-5.svg",
    type: "Foam",
    capacity: "6L Capacity",
    location: "Office HQ",
    locationDetail: "Server Room",
    status: "Expired",
    statusBg: "bg-[#fde1e1]",
    statusColor: "text-red-800",
    statusShadow: "shadow-[0px_0px_12px_#ee44444c]",
    pressureStatus: "Pressure: OK",
    pressureColor: "text-gray-600",
    pressureIcon: "/figmaAssets/frame----image.svg",
    pressureBold: false,
    cylinderStatus: "Cylinder: Rust",
    cylinderColor: "text-[#dc2525]",
    cylinderBold: true,
    expiryDate: "Oct 01, 2023",
    expiryColor: "text-[#dc2525]",
    expiryBold: true,
    buttonDisabled: false,
    buttonBg: "bg-[#0b1739]",
    buttonShadow:
      "shadow-[0px_2px_4px_-2px_#0000001a,0px_4px_6px_-1px_#0000001a]",
    rowBg: "bg-[#fdf1f166]",
  },
  {
    id: "EXT-2022-112",
    mfgDate: "Mfg: Jun 2022",
    icon: "/figmaAssets/frame-4.svg",
    type: "Water",
    capacity: "9L Capacity",
    location: "Warehouse B",
    locationDetail: "Loading Dock",
    status: "Under Maintenance",
    statusBg: "bg-[#dbeafd]",
    statusColor: "text-[#1e40ae]",
    statusShadow: "",
    pressureStatus: "Currently being serviced",
    pressureColor: "text-gray-400",
    pressureIcon: null,
    pressureBold: false,
    cylinderStatus: "",
    cylinderColor: "",
    cylinderBold: false,
    expiryDate: "-",
    expiryColor: "text-[#6b7180]",
    expiryBold: false,
    buttonDisabled: true,
    buttonBg: "bg-gray-200",
    buttonShadow: "",
    rowBg: "bg-transparent",
  },
  {
    id: "EXT-2023-078",
    mfgDate: "Mfg: Apr 2023",
    icon: "/figmaAssets/frame-6.svg",
    type: "Wet Chemical",
    capacity: "6L Capacity",
    location: "Office HQ",
    locationDetail: "Kitchen Area",
    status: "Valid",
    statusBg: "bg-[#dcfbe7]",
    statusColor: "text-[#156434]",
    statusShadow: "shadow-[0px_0px_12px_#21c55e4c]",
    pressureStatus: "Pressure: OK",
    pressureColor: "text-[#15a249]",
    pressureIcon: "/figmaAssets/frame----image.svg",
    pressureBold: true,
    cylinderStatus: "Cylinder: Excellent",
    cylinderColor: "text-gray-600",
    cylinderBold: false,
    expiryDate: "Mar 28, 2026",
    expiryColor: "text-gray-700",
    expiryBold: true,
    buttonDisabled: false,
    buttonBg: "bg-[#0b1739]",
    buttonShadow:
      "shadow-[0px_2px_4px_-2px_#0000001a,0px_4px_6px_-1px_#0000001a]",
    rowBg: "bg-transparent",
  },
];

export const ExtinguisherListSection = (): JSX.Element => {
  return (
    <Card className="relative w-full bg-[#ffffffe6] rounded-2xl overflow-hidden border border-solid border-[#e4e7eb80] shadow-[0px_8px_10px_-6px_#0000001a,0px_20px_25px_-5px_#0000001a]">
      <CardContent className="p-0">
        <div className="w-full overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-[linear-gradient(90deg,rgba(249,250,251,1)_0%,rgba(243,244,246,1)_100%)] border-b hover:bg-[linear-gradient(90deg,rgba(249,250,251,1)_0%,rgba(243,244,246,1)_100%)]">
                <TableHead className="[font-family:'Outfit',Helvetica] font-extrabold text-gray-600 text-[11.8px] tracking-[0.60px] leading-4 whitespace-nowrap">
                  EXTINGUISHER ID
                </TableHead>
                <TableHead className="[font-family:'Outfit',Helvetica] font-extrabold text-gray-600 text-[11.9px] tracking-[0.60px] leading-4 whitespace-nowrap">
                  DETAILS
                </TableHead>
                <TableHead className="[font-family:'Outfit',Helvetica] font-extrabold text-gray-600 text-[11.9px] tracking-[0.60px] leading-4 whitespace-nowrap">
                  LOCATION
                </TableHead>
                <TableHead className="[font-family:'Outfit',Helvetica] font-extrabold text-gray-600 text-[11.9px] tracking-[0.60px] leading-4 whitespace-nowrap">
                  STATUS
                </TableHead>
                <TableHead className="[font-family:'Outfit',Helvetica] font-extrabold text-gray-600 text-[11.9px] tracking-[0.60px] leading-4 whitespace-nowrap">
                  CONDITION
                </TableHead>
                <TableHead className="[font-family:'Outfit',Helvetica] font-extrabold text-gray-600 text-[11.8px] tracking-[0.60px] leading-4 whitespace-nowrap">
                  EXPIRY DATE
                </TableHead>
                <TableHead className="text-right [font-family:'Outfit',Helvetica] font-extrabold text-gray-600 text-[11.8px] tracking-[0.60px] leading-4 whitespace-nowrap">
                  ACTIONS
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="bg-[#ffffffcc]">
              {extinguisherData.map((item, index) => (
                <TableRow
                  key={index}
                  className={`${item.rowBg} border-t hover:bg-gray-50/50`}
                >
                  <TableCell className="py-5">
                    <div className="flex gap-2.5 items-center">
                      <img
                        className="w-11 h-11"
                        alt="Extinguisher icon"
                        src={item.icon}
                      />
                      <div className="flex flex-col gap-0.5">
                        <div className="[font-family:'JetBrains_Mono',Helvetica] font-extrabold text-[#0b1739] text-sm tracking-[0] leading-5 whitespace-nowrap">
                          {item.id}
                        </div>
                        <div className="[font-family:'Outfit',Helvetica] font-medium text-[#6b7180] text-xs tracking-[0] leading-4 whitespace-nowrap">
                          {item.mfgDate}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="py-5">
                    <div className="flex flex-col gap-0.5">
                      <div className="[font-family:'Outfit',Helvetica] font-bold text-[#111727] text-[13.2px] tracking-[0] leading-5 whitespace-nowrap">
                        {item.type}
                      </div>
                      <div className="[font-family:'Outfit',Helvetica] font-medium text-[#6b7180] text-xs tracking-[0] leading-4 whitespace-nowrap">
                        {item.capacity}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="py-5">
                    <div className="flex flex-col gap-0.5">
                      <div className="[font-family:'Outfit',Helvetica] font-bold text-[#111727] text-[13.6px] tracking-[0] leading-5 whitespace-nowrap">
                        {item.location}
                      </div>
                      <div className="[font-family:'Outfit',Helvetica] font-normal text-[#6b7180] text-xs tracking-[0] leading-4 whitespace-nowrap">
                        {item.locationDetail}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="py-5">
                    <Badge
                      className={`${item.statusBg} ${item.statusColor} ${item.statusShadow} h-6 px-3 rounded-full border-0 hover:${item.statusBg}`}
                    >
                      <span className="[font-family:'Outfit',Helvetica] font-extrabold text-[11.6px] tracking-[0] leading-4 whitespace-nowrap">
                        {item.status}
                      </span>
                    </Badge>
                  </TableCell>
                  <TableCell className="py-5">
                    {item.pressureIcon ? (
                      <div className="flex flex-col gap-1.5">
                        <div className="flex gap-1.5 items-center">
                          <img
                            className="w-3 h-3"
                            alt="Status icon"
                            src={item.pressureIcon}
                          />
                          <span
                            className={`[font-family:'Outfit',Helvetica] ${item.pressureBold ? "font-bold" : "font-medium"} ${item.pressureColor} text-[11.8px] tracking-[0] leading-4 whitespace-nowrap`}
                          >
                            {item.pressureStatus}
                          </span>
                        </div>
                        {item.cylinderStatus && (
                          <div
                            className={`[font-family:'Outfit',Helvetica] ${item.cylinderBold ? "font-extrabold" : "font-medium"} ${item.cylinderColor} text-xs tracking-[0] leading-4 whitespace-nowrap`}
                          >
                            {item.cylinderStatus}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div
                        className={`[font-family:'Outfit',Helvetica] font-normal ${item.pressureColor} text-xs tracking-[0] leading-4 whitespace-nowrap`}
                      >
                        {item.pressureStatus}
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="py-5">
                    <div
                      className={`[font-family:'Outfit',Helvetica] ${item.expiryBold ? "font-bold" : "font-medium"} ${item.expiryColor} text-[13.8px] tracking-[0] leading-5`}
                    >
                      {item.expiryDate}
                    </div>
                  </TableCell>
                  <TableCell className="py-5 text-right">
                    <Button
                      disabled={item.buttonDisabled}
                      className={`${item.buttonBg} ${item.buttonShadow} h-8 px-4 rounded-xl hover:${item.buttonBg} hover:opacity-90`}
                    >
                      <span
                        className={`[font-family:'Outfit',Helvetica] font-extrabold ${item.buttonDisabled ? "text-gray-400" : "text-white"} text-[11.8px] text-center tracking-[0] leading-4 whitespace-nowrap`}
                      >
                        Request Service
                      </span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="flex items-center px-6 py-4 bg-[#ffffffcc] border-t">
          <div className="[font-family:'Outfit',Helvetica] font-medium text-[14.1px] tracking-[0] leading-5">
            <span className="text-gray-700">Showing</span>
            <span className="text-[#0b1739]"> 1</span>
            <span className="text-gray-700"> to</span>
            <span className="text-[#0b1739]"> 10</span>
            <span className="text-gray-700"> of</span>
            <span className="text-[#0b1739]"> 1,248</span>
            <span className="text-gray-700"> results</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
