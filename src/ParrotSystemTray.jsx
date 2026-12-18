import { useEffect, useRef, useState } from "react";
import PanelClock from "./PanelClock";
import SystemMonitor from "./SystemMonitor";
import TrayIcons from "./TrayIcons";
import WorkspaceSwitcher from "./WorkspaceSwitcher";

export default function ParrotSystemTray({
  menuOpen = false,
  onBrightnessChange,
  showDesktop = false,
  onShowDesktopChange,
}) {
  const trayRef = useRef(null);
  const [openPopup, setOpenPopup] = useState(null);
  const [volume, setVolume] = useState(65);
  const [brightness, setBrightness] = useState(100);
  const [battery, setBattery] = useState({ level: null, charging: null });

  useEffect(() => {
    onBrightnessChange?.(brightness);
  }, [brightness, onBrightnessChange]);

  useEffect(() => {
    if (menuOpen) setOpenPopup(null);
  }, [menuOpen]);

  useEffect(() => {
    if (!openPopup) return undefined;

    const handlePointerDown = (event) => {
      if (trayRef.current && !trayRef.current.contains(event.target)) {
        setOpenPopup(null);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpenPopup(null);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openPopup]);

  return (
    <div
      ref={trayRef}
      className="flex h-full min-w-0 flex-1 items-center bg-[#2e3134] pl-2 text-[#e0e0e0]"
    >
      <SystemMonitor />
      <div className="min-w-2 flex-1" />
      <TrayIcons
        openPopup={openPopup}
        onPopupChange={setOpenPopup}
        volume={volume}
        setVolume={setVolume}
        brightness={brightness}
        setBrightness={setBrightness}
        battery={battery}
        setBattery={setBattery}
      />
      <div className="mx-1 hidden h-5 w-px bg-white/10 lg:block" />
      <WorkspaceSwitcher />
      <PanelClock />
      <button
        type="button"
        title={showDesktop ? "Restore windows" : "Show desktop"}
        aria-label={showDesktop ? "Restore windows" : "Show desktop"}
        aria-pressed={showDesktop}
        onClick={() => onShowDesktopChange?.(!showDesktop)}
        className="ml-1 hidden h-7 w-6 shrink-0 items-center justify-center rounded-sm text-[#e0e0e0] hover:bg-white/10 hover:text-white sm:flex"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <rect x="3" y="4" width="18" height="14" rx="1" />
          <path d="M3 8h18M10 21h4m-2-3v3" />
        </svg>
      </button>
    </div>
  );
}
