import { TrendingDownIcon, TrendingUpIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const metricsData = [
  {
    icon: "/figmaAssets/subtract.svg",
    title: "Pageviews",
    value: "50.8K",
    change: "28.4%",
    isPositive: true,
    chartImage: "/figmaAssets/group-1000005718.png",
  },
  {
    icon: "/figmaAssets/custome-icon-users-icon.svg",
    title: "Monthly users",
    value: "23.6K",
    change: "12.6%",
    isPositive: false,
    chartImage: "/figmaAssets/group-1000005718-1.png",
  },
  {
    icon: "/figmaAssets/subtract-1.svg",
    title: "New sign ups",
    value: "756",
    change: "3.1%",
    isPositive: true,
    chartImage: "/figmaAssets/group-1000005718-2.png",
  },
  {
    icon: "/figmaAssets/custome-icon--features-icon.svg",
    title: "Subscriptions",
    value: "2.3K",
    change: "11.3%",
    isPositive: true,
    chartImage: "/figmaAssets/group-1000005718-3.png",
  },
];

export const MetricsSummarySection = (): JSX.Element => {
  return (
    <section className="w-full relative">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metricsData.map((metric, index) => (
          <Card
            key={index}
            className="bg-secondary-colorscolor-1 border-[0.6px] border-[#343a4e] rounded-lg"
          >
            <CardContent className="p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <img
                    src={metric.icon}
                    alt={metric.title}
                    className="w-3 h-3"
                  />
                  <span className="font-text-single-100-medium font-[number:var(--text-single-100-medium-font-weight)] text-neutral-colors400 text-[length:var(--text-single-100-medium-font-size)] tracking-[var(--text-single-100-medium-letter-spacing)] leading-[var(--text-single-100-medium-line-height)] [font-style:var(--text-single-100-medium-font-style)]">
                    {metric.title}
                  </span>
                </div>
                <img
                  src={metric.chartImage}
                  alt="Chart"
                  className="w-[13px] h-4"
                />
              </div>

              <div className="flex items-center gap-1.5">
                <span className="font-special-headings-display-4 font-[number:var(--special-headings-display-4-font-weight)] text-neutral-colors100 text-[length:var(--special-headings-display-4-font-size)] tracking-[var(--special-headings-display-4-letter-spacing)] leading-[var(--special-headings-display-4-line-height)] [font-style:var(--special-headings-display-4-font-style)]">
                  {metric.value}
                </span>

                <Badge
                  className={`${
                    metric.isPositive
                      ? "bg-othergreen-50 border-[#05c16833]"
                      : "bg-otherred-50 border-[#ff5a6433]"
                  } border-[0.6px] rounded-sm px-1 py-0.5 h-auto`}
                >
                  <div className="flex items-center gap-0.5">
                    <span
                      className={`font-paragraph-small font-[number:var(--paragraph-small-font-weight)] ${
                        metric.isPositive
                          ? "text-system-colorsgreen-300"
                          : "text-system-colorsred-300"
                      } text-[length:var(--paragraph-small-font-size)] tracking-[var(--paragraph-small-letter-spacing)] leading-[var(--paragraph-small-line-height)] [font-style:var(--paragraph-small-font-style)]`}
                    >
                      {metric.change}
                    </span>
                    {metric.isPositive ? (
                      <TrendingUpIcon className="w-2 h-2" />
                    ) : (
                      <TrendingDownIcon className="w-2 h-2" />
                    )}
                  </div>
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
