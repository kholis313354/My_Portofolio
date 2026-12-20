import React, { useState, useEffect, useRef, useCallback } from "react";
import ParrotAppMenu, { SimpleMenu, PLACES, SYSTEM } from "./ParrotAppMenu";
import ParrotSystemTray from "./ParrotSystemTray";
import useWindowManager from "./useWindowManager";

const OsintTerminal = React.lazy(() => import("./OsintTerminal"));
const FirefoxWindow = React.lazy(() => import("./FirefoxWindow"));
const TryHackMeWindow = React.lazy(() => import("./TryHackMeWindow"));
const HackTheBoxWindow = React.lazy(() => import("./HackTheBoxWindow"));
const TerminalPage = React.lazy(() => import("./TerminalPage"));
const FilesWindow = React.lazy(() => import("./FilesWindow"));
const NotepadWindow = React.lazy(() => import("./NotepadWindow"));
const ParrotWallpaper = React.lazy(() => import("./ParrotWallpaper"));

const MINIMIZED_APPS = [
  { id: "notepad", title: "README.md - Notepad", glyph: "N" },
  { id: "terminal", title: "Terminal", glyph: ">_" },
  { id: "firefox", title: "Firefox ESR", glyph: "F" },
  { id: "files", title: "Files", glyph: "📁" },
  { id: "osint", title: "OSINT", glyph: "⌕" },
  { id: "tryhackme", title: "TryHackMe", glyph: "T" },
  { id: "hackthebox", title: "HackTheBox", glyph: "H" },
];

function DesktopIcon({ label, onClick, children, labelClassName = "" }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={onClick}
      className="desktop-icon group flex w-[64px] shrink-0 cursor-pointer flex-col items-center rounded p-1 text-center hover:bg-white/10"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden transition-transform duration-200 group-hover:scale-105">
        {children}
      </span>
      <span className="-mx-2 mt-1 block w-16 max-w-[64px]">
        <span
          className={`icon-label block max-w-full truncate text-center font-mono text-[10px] leading-tight ${labelClassName}`}
        >
          {label}
        </span>
      </span>
    </button>
  );
}

export default function ParrotDesktop({ setPage }) {
  const [userLocation, setUserLocation] = useState(null);
  const [locationLoading, setLocationLoading] = useState(true);
  const [locationError, setLocationError] = useState(null);
  const [desktopBrightness, setDesktopBrightness] = useState(100);
  const [showDesktopWindows, setShowDesktopWindows] = useState(false);
  const [openMenu, setOpenMenu] = useState(null); // "apps" | "places" | "system" | null
  const [recentApps, setRecentApps] = useState([]);
  const [toast, setToast] = useState(null);
  const panelRef = useRef(null);
  const desktopRef = useRef(null);
  const windowManager = useWindowManager({ panelRef, desktopRef });
  const openWindow = windowManager.openWindow;

  // Close menus when clicking outside the top panel
  useEffect(() => {
    if (!openMenu) return;
    const onDown = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [openMenu]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  const closeMenu = useCallback(() => setOpenMenu(null), []);
  const launchApp = (app) => {
    setOpenMenu(null);
    if (app.icon) {
      setRecentApps((prev) =>
        [app, ...prev.filter((a) => a.name !== app.name)].slice(0, 8),
      );
    }
    switch (app.action) {
      case "firefox":
        return openWindow("firefox");
      case "terminal":
        return openWindow("terminal");
      case "files":
        return openWindow("files");
      case "osint":
        return openWindow("osint");
      case "tryhackme":
        return openWindow("tryhackme");
      case "hackthebox":
        return openWindow("hackthebox");
      case "readme":
        return openWindow("notepad");
      case "profile":
        return setPage(4);
      case "lock":
      case "logout":
      case "reboot":
      case "shutdown":
        return setPage(0);
      case "about":
        return setToast({
          title: "Parrot OS 6 Security Edition",
          body: "Kholis Portfolio — interactive desktop demo.",
        });
      default:
        return setToast({
          title: app.name,
          body: "This application isn't available in the web demo.",
        });
    }
  };

  const toggleMenu = (name) =>
    setOpenMenu((cur) => (cur === name ? null : name));
  // When a menu is already open, hovering another top label switches to it (like MATE)
  const hoverMenu = (name) =>
    openMenu && openMenu !== name && setOpenMenu(name);

  useEffect(() => {
    const notepadTimeout = setTimeout(() => {
      openWindow("notepad");
    }, 1200);

    return () => clearTimeout(notepadTimeout);
  }, [openWindow]);

  return (
    <div className="w-full h-full bg-black fixed inset-0 z-50 flex flex-col font-sans overflow-hidden">
      <style>
        {`
          @keyframes slideIn {
            from { transform: translateY(-20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
          .icon-label { text-shadow: 1px 1px 2px black, 0 0 4px black; }
          .parrot-panel {
            background: linear-gradient(180deg, #1c1f22 0%, #111315 100%);
            box-shadow: 0 1px 0 rgba(255,255,255,0.04) inset, 0 2px 6px rgba(0,0,0,0.6);
            font-family: 'Noto Sans', 'Segoe UI', Ubuntu, 'Inter', sans-serif;
          }
          .panel-menu-label { letter-spacing: 0.1px; }
          @keyframes toastIn { from { transform: translateX(20px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }

          .desktop-windows-hidden { visibility: hidden !important; pointer-events: none !important; }
          .desktop-icons { scrollbar-width: thin; scrollbar-color: rgba(255,255,255,0.3) transparent; }
          .desktop-icons::-webkit-scrollbar { width: 4px; }
          .desktop-icons::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.3); border-radius: 4px; }
          .desktop-icons > * { flex: 0 0 auto; }
        `}
      </style>

      {/* Taskbar (MATE top panel) */}
      <div
        ref={panelRef}
        className="parrot-panel w-full h-[32px] border-b border-black/80 flex justify-between items-center px-1 z-[150] relative select-none"
      >
        {/* Left: Parrot logo + Applications / Places / System */}
        <div className="flex items-center h-full">
          <div className="relative h-full flex items-center">
            <button
              id="panel-parrot-logo"
              title="Applications"
              onClick={() => toggleMenu("apps")}
              className={`flex items-center justify-center w-[24px] h-[24px] rounded-sm overflow-hidden p-[2px] mr-[2px] transition-colors ${
                openMenu === "apps" ? "bg-white/15" : "hover:bg-white/10"
              }`}
            >
              <img
                src="/images/parrot-logo.jpg"
                alt="Parrot OS"
                className="w-full h-full object-cover rounded-full"
              />
            </button>
            {openMenu === "apps" && (
              <ParrotAppMenu
                onLaunch={launchApp}
                recentApps={recentApps}
                onClose={closeMenu}
              />
            )}
          </div>

          {/* Top Menu Labels (Parrot OS MATE Style) */}
          <div className="hidden md:flex items-center h-full text-[12.5px] text-[#e6e6e6]">
            {[
              { id: "apps", label: "Applications" },
              { id: "places", label: "Places" },
              { id: "system", label: "System" },
            ].map((m) => (
              <div key={m.id} className="relative h-full flex items-center">
                <button
                  id={`panel-menu-${m.id}`}
                  onClick={() => toggleMenu(m.id)}
                  onMouseEnter={() => hoverMenu(m.id)}
                  className={`panel-menu-label h-[22px] px-[7px] rounded-sm transition-colors ${
                    openMenu === m.id
                      ? "bg-[#3daee9]/25 text-white shadow-[inset_0_0_0_1px_rgba(61,174,233,0.55)]"
                      : "hover:bg-white/10"
                  }`}
                >
                  {m.label}
                </button>
                {m.id === "places" && openMenu === "places" && (
                  <SimpleMenu items={PLACES} onLaunch={launchApp} />
                )}
                {m.id === "system" && openMenu === "system" && (
                  <SimpleMenu items={SYSTEM} onLaunch={launchApp} />
                )}
              </div>
            ))}
          </div>

          {/* Quick Action Icons */}
          <div className="hidden sm:flex items-center space-x-[2px] border-l border-white/10 pl-2 ml-2">
            {/* Menu Alternate Context */}
            <div
              title="Show Applications"
              onClick={() => toggleMenu("apps")}
              className="flex items-center justify-center w-6 h-6 hover:bg-white/10 border border-transparent hover:border-gray-600 rounded cursor-pointer text-gray-300"
            >
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="currentColor"
              >
                <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
              </svg>
            </div>
            {/* Firefox */}
            <div
              className="flex items-center justify-center w-6 h-6 hover:bg-white/10 border border-transparent hover:border-gray-600 rounded cursor-pointer transition-all"
              onClick={() => openWindow("firefox")}
            >
              <div className="w-[14px] h-[14px] rounded-full overflow-hidden shadow-sm">
                <img
                  src="/images/firefox.jpg"
                  className="w-full h-full object-cover"
                  alt="Firefox"
                />
              </div>
            </div>
            {/* Terminal */}
            <div
              className="flex items-center justify-center w-6 h-6 hover:bg-white/10 border border-transparent hover:border-gray-600 rounded cursor-pointer text-gray-300 transition-all"
              onClick={() => openWindow("terminal")}
            >
              <div className="w-[16px] h-[12px] bg-[#1a1a1a] border border-gray-500 rounded flex items-center px-0.5 shadow-inner">
                <span className="text-[6px] text-green-500 font-mono font-bold leading-none">
                  {">_"}
                </span>
              </div>
            </div>
            {/* Files */}
            <div
              className="flex items-center justify-center w-6 h-6 hover:bg-white/10 border border-transparent hover:border-gray-600 rounded cursor-pointer text-[#00b4d8] transition-all"
              onClick={() => openWindow("files")}
            >
              <svg
                viewBox="0 0 24 24"
                width="15"
                height="15"
                fill="currentColor"
              >
                <path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z" />
              </svg>
            </div>
          </div>
          {MINIMIZED_APPS.map(
            (app) =>
              windowManager.windows[app.id].open &&
              windowManager.windows[app.id].minimized && (
                <button
                  key={app.id}
                  type="button"
                  title={app.title}
                  aria-label={`Restore ${app.title}`}
                  onClick={() => windowManager.restoreWindow(app.id)}
                  className="flex h-6 w-6 items-center justify-center rounded border border-transparent text-gray-300 transition-all hover:border-gray-600 hover:bg-white/10"
                >
                  {app.id === "firefox" ? (
                    <img
                      src="/images/firefox.jpg"
                      alt=""
                      className="h-4 w-4 rounded-full"
                    />
                  ) : app.id === "tryhackme" || app.id === "hackthebox" ? (
                    <img
                      src={
                        app.id === "tryhackme"
                          ? "/images/TryHackMe.png"
                          : "/images/hackthebox.png"
                      }
                      alt=""
                      className="h-4 w-4 rounded-full object-cover"
                    />
                  ) : app.id === "notepad" ? (
                    <svg
                      viewBox="0 0 24 24"
                      width="15"
                      height="15"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm-2 16c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm1-4h-2V7h2v7z" />
                    </svg>
                  ) : (
                    <span className="text-[10px] font-bold leading-none">
                      {app.glyph}
                    </span>
                  )}
                </button>
              ),
          )}
        </div>

        {/* Right Info */}
        <ParrotSystemTray
          menuOpen={Boolean(openMenu)}
          onBrightnessChange={setDesktopBrightness}
          showDesktop={showDesktopWindows}
          onShowDesktopChange={setShowDesktopWindows}
        />
      </div>

      {/* Main Desktop Space */}
      <div ref={desktopRef} className="relative flex-grow h-full w-full">
        {/* Real Wallpaper Image */}
        <React.Suspense fallback={<div className="pointer-events-none absolute inset-0 z-0 bg-[#010405]" />}>
          <ParrotWallpaper />
        </React.Suspense>
        {desktopBrightness < 100 && (
          <div
            className="absolute inset-0 z-40 bg-black pointer-events-none"
            style={{ opacity: (100 - desktopBrightness) / 100 }}
          />
        )}

        {/* Desktop Icons Container */}
        <div className="desktop-icons absolute top-4 left-4 z-0 flex max-h-[calc(100vh-52px)] max-w-[calc(100vw-32px)] flex-col flex-wrap content-start items-center gap-2 overflow-x-hidden overflow-y-auto">
          <DesktopIcon
            label="README.md"
            onClick={() => openWindow("notepad")}
          >
            <svg viewBox="0 0 24 24" width="32" height="32" fill="white">
              <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm-2 16c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm1-4h-2V7h2v7z" />
            </svg>
          </DesktopIcon>

          <DesktopIcon label="Terminal" onClick={() => openWindow("terminal")}>
            <div className="flex h-full w-full flex-col justify-between rounded border border-gray-600 bg-[#1e1e1e] shadow-md">
              <div className="flex h-3 items-center rounded-t-sm bg-gray-300 px-1">
                <div className="h-1.5 w-1.5 rounded-full bg-red-500"></div>
              </div>
              <div className="pl-1 font-mono text-[10px] leading-none text-[#00ff41]">
                &gt;_
              </div>
            </div>
          </DesktopIcon>

          <DesktopIcon label="Files" onClick={() => openWindow("files")}>
            <svg viewBox="0 0 24 24" width="32" height="32" fill="#3b82f6">
              <path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z" />
            </svg>
          </DesktopIcon>

          <DesktopIcon label="Firefox ESR" onClick={() => openWindow("firefox")}>
            <img
              src="/images/firefox.jpg"
              alt=""
              className="h-full w-full rounded-full border border-orange-500/30 bg-[#0d0d0d] object-cover shadow-md"
            />
          </DesktopIcon>

          <DesktopIcon
            label="OSINT"
            onClick={() => openWindow("osint")}
            labelClassName="font-bold text-[#00b4d8]"
          >
            <div className="flex h-full w-full items-center justify-center rounded-full border border-[#00b4d8] bg-[#0d0d0d] transition-shadow group-hover:shadow-[0_0_10px_#00b4d8]">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="#00b4d8">
                <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
                <circle cx="9.5" cy="9.5" r="2.5" fill="#00b4d8" />
              </svg>
            </div>
          </DesktopIcon>

          <DesktopIcon
            label="TryHackMe"
            onClick={() => openWindow("tryhackme")}
          >
            <img
              src="/images/TryHackMe.png"
              alt=""
              className="h-full w-full rounded-full bg-[#0d0d0d] object-cover transition-[filter] group-hover:drop-shadow-[0_0_8px_#c11111]"
            />
          </DesktopIcon>

          <DesktopIcon
            label="HackTheBox"
            onClick={() => openWindow("hackthebox")}
          >
            <img
              src="/images/hackthebox.png"
              alt=""
              className="h-full w-full rounded-full bg-[#0d0d0d] object-cover transition-[filter] group-hover:drop-shadow-[0_0_8px_#9fef00]"
            />
          </DesktopIcon>

          <DesktopIcon
            label="My Profile"
            onClick={() => setPage(4)}
            labelClassName="font-bold text-[#00b4d8]"
          >
            <div className="flex h-full w-full items-center justify-center rounded-full border border-[#00b4d8] bg-[#0d0d0d] transition-shadow group-hover:shadow-[0_0_10px_#00b4d8]">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="#00b4d8">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
            </div>
          </DesktopIcon>
        </div>

        <div className={showDesktopWindows ? "desktop-windows-hidden" : ""}>
          {windowManager.windows.notepad.open && (
            <React.Suspense fallback={null}>
              <NotepadWindow manager={windowManager} />
            </React.Suspense>
          )}

          {/* OSINT Terminal Window Modal */}
          {windowManager.windows.osint.open && (
            <React.Suspense fallback={null}>
              <OsintTerminal manager={windowManager} />
            </React.Suspense>
          )}

          {/* Notification toast (MATE notification daemon style) */}
          {toast && (
            <div
              className="fixed top-[42px] right-3 z-[300] w-[280px] max-w-[calc(100vw-24px)] bg-[#2a2e32]/95 border border-[#45494e] rounded-[4px] shadow-[0_8px_24px_rgba(0,0,0,0.6)] p-3 flex gap-3 cursor-pointer"
              style={{ animation: "toastIn 0.2s ease-out" }}
              onClick={() => setToast(null)}
            >
              <img
                src="/images/parrot-logo.jpg"
                alt=""
                className="w-8 h-8 rounded-full object-cover flex-shrink-0"
              />
              <div className="min-w-0">
                <div className="text-[12.5px] font-semibold text-[#eff0f1] truncate">
                  {toast.title}
                </div>
                <div className="text-[11.5px] text-[#b8bcc0] leading-snug mt-0.5">
                  {toast.body}
                </div>
              </div>
            </div>
          )}

          {windowManager.windows.terminal.open && (
            <React.Suspense fallback={null}>
              <TerminalPage
                manager={windowManager}
                restoreCount={windowManager.windows.terminal.restoreCount}
                onAccessGranted={() => setPage(4)}
              />
            </React.Suspense>
          )}

          {windowManager.windows.tryhackme.open && (
            <React.Suspense fallback={null}>
              <TryHackMeWindow manager={windowManager} />
            </React.Suspense>
          )}
          {windowManager.windows.hackthebox.open && (
            <React.Suspense fallback={null}>
              <HackTheBoxWindow manager={windowManager} />
            </React.Suspense>
          )}
          {windowManager.windows.files.open && (
            <React.Suspense fallback={null}>
              <FilesWindow manager={windowManager} />
            </React.Suspense>
          )}

          {/* Firefox ESR GeoLocation Modal */}
          {windowManager.windows.firefox.open && (
            <React.Suspense fallback={null}>
              <FirefoxWindow
                manager={windowManager}
                showFirefox={windowManager.windows.firefox.open}
                restoreCount={windowManager.windows.firefox.restoreCount}
                onClose={() => {
                  windowManager.closeWindow("firefox");
                  setUserLocation(null);
                  setLocationLoading(true);
                  setLocationError(null);
                }}
                userLocation={userLocation}
                setUserLocation={setUserLocation}
                locationLoading={locationLoading}
                setLocationLoading={setLocationLoading}
                locationError={locationError}
                setLocationError={setLocationError}
              />
            </React.Suspense>
          )}
        </div>
      </div>
    </div>
  );
}
