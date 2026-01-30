"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchInput() {
  const router = useRouter();
  const [value, setValue] = useState("");

  const search = () => {
    if (!value) return;
    router.push(`/pokemon/${value}`);
  };

  return (
    <div>
      <input
        placeholder="Search Pokémon"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button onClick={search}>Search</button>
    </div>
  );
}
