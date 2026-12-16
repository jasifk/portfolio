"use client"

import { useEffect, useState } from "react"

const formatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Kolkata",
})

/** Current time in Kerala; rendered only on the client to avoid hydration drift. */
export function LocalTime() {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const tick = () => setTime(formatter.format(new Date()))
    tick()
    const id = setInterval(tick, 30_000)
    return () => clearInterval(id)
  }, [])

  return (
    <span className="tabular-nums">{time ? `${time} IST` : "IST"}</span>
  )
}
