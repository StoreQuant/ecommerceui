import {
  SelectorCard,
  SelectorCardContent,
  SelectorCardDescription,
  SelectorCardIndicator,
  SelectorCardTitle,
  SelectorGroup,
} from "../selectors/selector";

const materials = [
  { value: "foam", title: "Memory foam", description: "Contouring foam" },
  { value: "hybrid", title: "Hybrid", description: "Foam over coils" },
];

/** Two options joined into one control, for a build choice that does not change the price, such as a material. */
export default function Segmented() {
  return (
    <SelectorGroup aria-label="Material" name="material" defaultValue="hybrid" layout="joined" columns={2}>
      {materials.map((material) => (
        <SelectorCard key={material.value} value={material.value}>
          <SelectorCardIndicator hidden />
          <SelectorCardContent justify="center">
            <SelectorCardTitle>{material.title}</SelectorCardTitle>
            <SelectorCardDescription>{material.description}</SelectorCardDescription>
          </SelectorCardContent>
        </SelectorCard>
      ))}
    </SelectorGroup>
  );
}
