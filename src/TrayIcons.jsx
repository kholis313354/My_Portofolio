import { useEffect, useState } from "react";

const ICON_STYLE = "h-4 w-4 text-[#e0e0e0]";

function TrayButton({ label, popup, openPopup, children, className = "" }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-expanded={openPopup === popup}
      onClick={() => openPopup(openPopup === popup ? null : popup)}
      className={`flex h-7 w-6 shrink-0 items-center justify-center rounded-sm text-[#e0e0e0] transition-colors hover:bg-white/10 hover:text-white ${className}`}
    >
      {children}
    </button>
  );
}

function Popup({ children }) {
  return (
    <div className="absolute right-0 top-[calc(100%+5px)] z-[220] min-w-[190px] rounded border border-[#45494e] bg-[#2a2e32] p-3 text-[11px] text-[#e0e0e0] shadow-[0_8px_24px_rgba(0,0,0,0.65)]">
      {children}
    </div>
  );
}

export default function TrayIcons({
  openPopup,
  onPopupChange,
  volume,
  setVolume,
  brightness,
  setBrightness,
  battery,
  setBattery,
}) {
  useEffect(() => {
    let active = true;
    let batteryManager;

    if (typeof navigator.getBattery !== "function") {
      setBattery({ level: null, charging: null });
      return () => {
        active = false;
      };
    }

    const updateBattery = () => {
      if (!active || !batteryManager) return;
      setBattery({
        level: Math.round(batteryManager.level * 100),
        charging: batteryManager.charging,
      });
    };

    navigator
      .getBattery()
      .then((manager) => {
        if (!active) return;
        batteryManager = manager;
        updateBattery();
        manager.addEventListener("levelchange", updateBattery);
        manager.addEventListener("chargingchange", updateBattery);
      })
      .catch(() => {
        if (active) setBattery({ level: null, charging: null });
      });

    return () => {
      active = false;
      if (batteryManager) {
        batteryManager.removeEventListener("levelchange", updateBattery);
        batteryManager.removeEventListener("chargingchange", updateBattery);
      }
    };
  }, [setBattery]);

  const closePopup = () => onPopupChange(null);

  return (
    <div className="relative flex h-full shrink-0 items-center gap-[2px]">
      <TrayButton
        label="Volume"
        popup="volume"
        openPopup={openPopup}
        className="hidden lg:flex"
      >
        <svg viewBox="0 0 24 24" className={ICON_STYLE} fill="currentColor">
          <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54z" />
        </svg>
      </TrayButton>
      <TrayButton
        label="Bluetooth"
        popup="bluetooth"
        openPopup={openPopup}
        className="hidden lg:flex"
      >
        <svg
          viewBox="0 0 24 24"
          className={ICON_STYLE}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m7 7 10 10-5 5V2l5 5L7 17" />
        </svg>
      </TrayButton>
      <TrayButton
        label="Brightness"
        popup="brightness"
        openPopup={openPopup}
        className="hidden lg:flex"
      >
        <svg
          viewBox="0 0 24 24"
          className={ICON_STYLE}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
        </svg>
      </TrayButton>
      <TrayButton label="Wi-Fi" popup="wifi" openPopup={openPopup}>
        <svg viewBox="0 0 24 24" className={ICON_STYLE} fill="currentColor">
          <path d="M1 9l2 2c5-5 13-5 18 0l2-2C17 3 7 3 1 9zm4 4 2 2c2.8-2.8 7.2-2.8 10 0l2-2c-3.9-3.9-10.1-3.9-14 0zm4 4 3 3 3-3c-1.7-1.7-4.3-1.7-6 0z" />
        </svg>
      </TrayButton>
      <TrayButton label="Battery" popup="battery" openPopup={openPopup}>
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 text-[#63c174]"
          fill="currentColor"
        >
          <path d="M16 4h-1V2h-6v2H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm-4 14-3-4h2v-4l4 5h-2v3z" />
        </svg>
      </TrayButton>
      <TrayButton
        label="Hidden tray"
        popup="hidden"
        openPopup={openPopup}
        className="hidden lg:flex"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-3 w-3 text-[#e0e0e0]"
          fill="currentColor"
        >
          <path d="m7 10 5 5 5-5z" />
        </svg>
      </TrayButton>

      {openPopup === "volume" && (
        <Popup>
          <label className="flex flex-col gap-2">
            <span>Volume: {volume}%</span>
            <input
              aria-label="Volume level"
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(event) => setVolume(Number(event.target.value))}
              className="w-full accent-[#2e8b57]"
            />
          </label>
        </Popup>
      )}
      {openPopup === "brightness" && (
        <Popup>
          <label className="flex flex-col gap-2">
            <span>Brightness: {brightness}%</span>
            <input
              aria-label="Brightness level"
              type="range"
              min="20"
              max="100"
              value={brightness}
              onChange={(event) => setBrightness(Number(event.target.value))}
              className="w-full accent-[#2e8b57]"
            />
          </label>
        </Popup>
      )}
      {openPopup === "wifi" && (
        <Popup>
          <div className="font-semibold">Wi-Fi</div>
          <div className="mt-1 text-[#aeb4b9]">Connected · Parrot Network</div>
          <button
            type="button"
            className="mt-3 rounded bg-white/10 px-2 py-1 hover:bg-white/15"
            onClick={closePopup}
          >
            Network settings
          </button>
        </Popup>
      )}
      {openPopup === "bluetooth" && (
        <Popup>
          <div className="font-semibold">Bluetooth</div>
          <div className="mt-1 text-[#aeb4b9]">Bluetooth is on</div>
          <button
            type="button"
            className="mt-3 rounded bg-white/10 px-2 py-1 hover:bg-white/15"
            onClick={closePopup}
          >
            Bluetooth settings
          </button>
        </Popup>
      )}
      {openPopup === "battery" && (
        <Popup>
          <div className="font-semibold">Battery</div>
          <div className="mt-1 text-[#aeb4b9]">
            {battery.level === null
              ? "Battery status unavailable"
              : `${battery.level}%${battery.charging ? " · Charging" : ""}`}
          </div>
        </Popup>
      )}
      {openPopup === "hidden" && (
        <Popup>
          <div className="font-semibold">Hidden tray icons</div>
          <div className="mt-1 text-[#aeb4b9]">No hidden icons</div>
        </Popup>
      )}
    </div>
  );
}
