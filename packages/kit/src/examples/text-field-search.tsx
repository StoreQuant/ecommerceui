"use client";

import { Search, X } from "lucide-react";
import { useState } from "react";
import { TextField, TextFieldAction, TextFieldControl, TextFieldIcon, TextFieldInput, TextFieldLabel } from "../primitives/text-field";

/** A search over the reviews: a hidden label, a leading magnifier, and a ghost clear button once there is a query. */
export default function TextFieldSearch() {
  const [query, setQuery] = useState("taste");
  return (
    <TextField style={{ width: "100%", maxWidth: 420, margin: "0 auto" }}>
      <TextFieldLabel hidden>Search 8,242 reviews</TextFieldLabel>
      <TextFieldControl>
        <TextFieldIcon>
          <Search size={18} />
        </TextFieldIcon>
        <TextFieldInput type="search" placeholder="Search 8,242 reviews" value={query} onValueChange={setQuery} />
        {query ? (
          <TextFieldAction variant="ghost" type="button" aria-label="Clear the search" onClick={() => setQuery("")}>
            <X size={18} />
          </TextFieldAction>
        ) : null}
      </TextFieldControl>
    </TextField>
  );
}
