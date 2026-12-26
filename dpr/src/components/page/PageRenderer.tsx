import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { navigate } from "@/services/navigation";
import type { PageItem, PageSection } from "@/Types/page";

import { sectionRegistry } from "./sectionRegistry";

export function PageRenderer({ sections }: { sections: PageSection[] }) {
  const rails = Array.isArray(sections) ? sections : [];

  const handleCardPress = (sectionType: PageSection["type"], item: PageItem) => {
    if (sectionType === "vert" || sectionType === "horiz") {
      navigate({ type: "details", id: item.id });
      return;
    }
  };

  if (rails.length === 0) {
    return (
      <ThemedView className="flex-1 items-center justify-center px-6">
        <ThemedText>No content available</ThemedText>
      </ThemedView>
    );
  }

  return (
    <>
      {rails.map((section) => {
        const Component = sectionRegistry[section.type];

        if (!Component) {
          return null;
        }
        
        if (section.type === "horiz" || section.type === "vert") {
          return (
            <Component
              key={section.id}
              section={section}
              onPressItem={(item) => handleCardPress(section.type, item)}
            />
          );
        }

        return <Component key={section.id} section={section} />;
      })}
    </>
  );
}
