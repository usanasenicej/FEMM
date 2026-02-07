import { ExtinguisherLifecycleSection } from "./sections/ExtinguisherLifecycleSection";
import { ExtinguisherListSection } from "./sections/ExtinguisherListSection";
import { MetricsSummarySection } from "./sections/MetricsSummarySection";
import { SearchExportSection } from "./sections/SearchExportSection";
import { SidebarMenuSection } from "./sections/SidebarMenuSection";
import { TopBarSection } from "./sections/TopBarSection";

export const MyFire = (): JSX.Element => {
  return (
    <div className="bg-surfacebackground w-full min-h-screen flex">
      <SidebarMenuSection />
      <div className="flex-1 flex flex-col">
        <TopBarSection />
        <main className="flex-1 flex flex-col overflow-auto">
          <MetricsSummarySection />
          <ExtinguisherLifecycleSection />
          <SearchExportSection />
          <ExtinguisherListSection />
        </main>
      </div>
    </div>
  );
};
