"use client"

import { useState } from "react"
import { StartupCard, type Startup } from "@/components/site-ui"

/** Portfolio grid with a funding-stage filter. */
export default function StartupGrid({ startups }: { startups: Startup[] }) {
  const stages = ["All", ...Array.from(new Set(startups.map((s) => s.status)))]
  const [stage, setStage] = useState("All")
  const visible = stage === "All" ? startups : startups.filter((s) => s.status === stage)

  return (
    <>
      <div className="filters" role="group" aria-label="Filter by funding stage">
        {stages.map((s) => (
          <button key={s} type="button" aria-pressed={s === stage} onClick={() => setStage(s)}>
            {s}
            <span className="count">{s === "All" ? startups.length : startups.filter((x) => x.status === s).length}</span>
          </button>
        ))}
      </div>
      {/* key restarts the entrance animation whenever the filter changes */}
      <div className="g3 pop" key={stage} style={{ marginTop: 24 }} aria-live="polite">
        {visible.map((s) => (
          <StartupCard key={s.name} s={s} />
        ))}
      </div>
    </>
  )
}
