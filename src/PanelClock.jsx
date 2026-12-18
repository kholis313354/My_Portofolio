import { useEffect, useState } from "react";

function getClockValues() {
  const now = new Date();
  return {
    time: now.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    }),
    date: `${String(now.getDate()).padStart(2, "0")}/${String(
      now.getMonth() + 1,
    ).padStart(2, "0")}/${now.getFullYear()}`,
  };
}

export default function PanelClock() {
  const [clock, setClock] = useState(getClockValues);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setClock(getClockValues());
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div
      className="flex h-full shrink-0 flex-col items-center justify-center px-1 leading-none text-[#e0e0e0]"
      aria-label={`${clock.time}, ${clock.date}`}
    >
      <span className="whitespace-nowrap text-[12px] font-mono">
        {clock.time}
      </span>
      <span className="mt-[2px] whitespace-nowrap text-[9px] font-sans text-[#b8bbbe]">
        {clock.date}
      </span>
    </div>
  );
}
