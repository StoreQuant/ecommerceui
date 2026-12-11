"use client";

import { Button } from "../primitives/button";
import { useState } from "react";
import { ButtonFrame } from "./_lib/button-frame";

export const previews = [
  { label: "Loading", props: { loading: true } },
  { label: "On click", props: { loading: false } },
];

// `loading` holds the state so it can be seen; "On click" starts at rest and a press runs a 1.5s action.
/** A button in its loading state, keeping its width while a spinner replaces the label. */
export default function ButtonLoading({ loading = true }: { loading?: boolean }) {
  const [adding, setAdding] = useState(false);
  return (
    <ButtonFrame>
      <Button
        size="xl"
        block
        loading={loading || adding}
        onClick={() => {
          setAdding(true);
          setTimeout(() => setAdding(false), 1500);
        }}
      >
        Add to cart
      </Button>
    </ButtonFrame>
  );
}
