
"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-2xl font-bold">
        Count: {count}
      </p>

      <button
        onClick={() => setCount(count + 1)}
        className="rounded-lg bg-gray-600 px-6 py-3 text-white"
      >
        Add +1
      </button>
    </div>
  );
}
