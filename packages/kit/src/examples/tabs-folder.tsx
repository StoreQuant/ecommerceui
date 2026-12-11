"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "../primitives/tabs";

const PANELS = [
  {
    value: "video",
    label: "Video reviews",
    body: "Forty-two customers filmed their first week: what they mixed it with, how it tasted iced, and how the afternoon felt.",
  },
  {
    value: "written",
    label: "Written reviews",
    body: "8,242 verified reviews, 4.8 out of 5. The most mentioned words: smooth, filling, and finally no sugar crash.",
  },
];

/**
 * A folder of two tabs on a tinted band: the chosen tab takes the panel's fill (--ec-bg) and sits flush on it, with no
 * gap, ring or shadow, so the two read as one shape against the band.
 */
export default function TabsFolder() {
  return (
    <div className="ec-band-tint" style={{ width: "100%", padding: "var(--cui-space-8) var(--cui-space-4)" }}>
      <Tabs variant="folder" defaultValue="video">
        <TabsList aria-label="Reviews">
          {PANELS.map((panel) => (
            <TabsTrigger key={panel.value} value={panel.value}>
              {panel.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {PANELS.map((panel) => (
          <TabsContent key={panel.value} value={panel.value}>
            {panel.body}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
