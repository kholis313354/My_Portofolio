import React, { useState, useRef, useLayoutEffect, useEffect, useMemo } from "react";
import {
  SiVim,
  SiNeovim,
  SiVscodium,
  SiFirefox,
  SiSqlite,
  SiWireshark,
  SiBurpsuite,
  SiMetasploit,
  SiGit,
  SiPython,
  SiGimp,
  SiInkscape,
  SiBlender,
  SiVlcmediaplayer,
  SiLibreoffice,
  SiThunderbird,
  SiTorbrowser,
  SiKeepassxc,
  SiDocker,
  SiOwasp,
  SiNodedotjs,
  SiOpenvpn,
  SiWireguard,
  SiAudacity,
  SiObsstudio,
  SiTelegram,
  SiSignal,
  SiProtonvpn,
  SiFilezilla,
  SiQbittorrent,
  SiOpenjdk,
  SiR,
  SiOctave,
  SiGnuemacs,
  SiParrotsecurity,
  SiHtop,
  SiVirtualbox,
  SiTransmission,
  SiKrita,
  SiMpv,
  SiGnuprivacyguard,
  SiJupyter,
  SiGnubash,
} from "react-icons/si";
import {
  MdArchive,
  MdCalculate,
  MdSearch,
  MdEdit,
  MdEmojiEmotions,
  MdKeyboard,
  MdSettings,
  MdKey,
  MdScreenshot,
  MdCleaningServices,
  MdTerminal,
  MdFolder,
  MdLock,
  MdLogout,
  MdRestartAlt,
  MdHelp,
  MdDescription,
  MdImage,
  MdMusicNote,
  MdVideocam,
  MdPublic,
  MdSecurity,
  MdBugReport,
  MdScience,
  MdFunctions,
  MdMemory,
  MdBackup,
  MdArrowForward,
  MdPowerSettingsNew,
  MdBedtime,
  MdSportsEsports,
  MdExtension,
  MdGridView,
  MdWifi,
  MdShield,
  MdVisibilityOff,
  MdDeleteSweep,
  MdCode,
  MdPhotoCamera,
  MdStorage,
  MdMonitorHeart,
  MdApps,
  MdCasino,
  MdNotes,
  MdMenuBook,
  MdInfo,
  MdDns,
  MdTableChart,
  MdSlideshow,
  MdPictureAsPdf,
  MdFingerprint,
  MdRadar,
  MdLan,
  MdPassword,
  MdHttp,
  MdDeveloperBoard,
  MdQueryStats,
  MdPerson,
  MdDashboard,
  MdHistory,
  MdInsertDriveFile,
  MdHome,
  MdDesktopWindows,
  MdDownload,
  MdComputer,
  MdDelete,
  MdTune,
  MdAdminPanelSettings,
} from "react-icons/md";

/* ------------------------------------------------------------------ */
/*  Helpers to declare apps                                            */
/* ------------------------------------------------------------------ */
// Brand app (full-colour glyph)
const si = (name, icon, color, action) => ({ name, icon, color, action });
// Generic app (white glyph on a coloured rounded tile)
const md = (name, icon, tile, action) => ({ name, icon, tile, action });

const T = {
  blue: "linear-gradient(135deg,#3daee9,#1d74b5)",
  teal: "linear-gradient(135deg,#1abc9c,#11806a)",
  green: "linear-gradient(135deg,#7cc142,#3f8b1f)",
  orange: "linear-gradient(135deg,#f6a440,#d2600f)",
  red: "linear-gradient(135deg,#ef5350,#b71c1c)",
  purple: "linear-gradient(135deg,#a974e6,#6a3bb5)",
  yellow: "linear-gradient(135deg,#ffd54f,#f4a300)",
  grey: "linear-gradient(135deg,#8c97a3,#4d5761)",
  dark: "linear-gradient(135deg,#3a3f45,#16191c)",
  cyan: "linear-gradient(135deg,#26e0ef,#0a8fa6)",
  pink: "linear-gradient(135deg,#f06292,#ad1457)",
};

/* ------------------------------------------------------------------ */
/*  Shared apps                                                        */
/* ------------------------------------------------------------------ */
const A = {
  firefox: si("Firefox ESR", SiFirefox, "#FF7139", "firefox"),
  tor: si("Tor Browser", SiTorbrowser, "#9b5fd1"),
  vscodium: si("VSCodium", SiVscodium, "#2F80ED"),
  vim: si("Vim", SiVim, "#2fb84a"),
  neovim: si("Neovim", SiNeovim, "#57A143"),
  sqlite: si("DB Browser for SQLite", SiSqlite, "#4fa3d1"),
  geany: md("Geany", MdCode, T.orange),
  metaclean: md("Metadata Cleaner", MdCleaningServices, T.teal),
  spectacle: md("Spectacle", MdScreenshot, T.blue),
  terminal: md("MATE Terminal", MdTerminal, T.dark, "terminal"),
  files: md("Files", MdFolder, T.blue, "files"),
  burp: si("Burp Suite", SiBurpsuite, "#FF6633"),
  msf: si("Metasploit Framework", SiMetasploit, "#2596CD"),
  wireshark: si("Wireshark", SiWireshark, "#3b9fd6"),
  zap: si("OWASP ZAP", SiOwasp, "#ffffff"),
  nmap: md("Nmap", MdRadar, T.cyan),
  sqlmap: md("sqlmap", MdStorage, T.orange),
  john: md("John the Ripper", MdPassword, T.red),
  hashcat: md("Hashcat", MdPassword, T.purple),
  maltego: md("Maltego", MdPublic, T.blue, "osint"),
  harvester: md("theHarvester", MdSearch, T.green, "osint"),
  recon: md("Recon-ng", MdRadar, T.teal, "osint"),
  ghidra: md("Ghidra", MdDeveloperBoard, T.red),
  r2: md("radare2", MdMemory, T.grey),
  jupyter: si("Jupyter Notebook", SiJupyter, "#F37626"),
  keepass: si("KeePassXC", SiKeepassxc, "#6CAC4D"),
  calc: md("KCalc", MdCalculate, T.grey),
};

/* ------------------------------------------------------------------ */
/*  Menu tree (mirrors Parrot OS Security categories)                  */
/* ------------------------------------------------------------------ */
export const MENU = [
  {
    name: "Privacy",
    items: [
      md("AnonSurf", MdVisibilityOff, T.purple),
      md("AnonSurf GUI", MdShield, T.purple),
      md("BleachBit", MdDeleteSweep, T.red),
      si("Kleopatra (GnuPG)", SiGnuprivacyguard, "#2fa8e8"),
      A.keepass,
      A.metaclean,
      md("OnionShare", MdShield, T.purple),
      si("ProtonVPN", SiProtonvpn, "#66DEB1"),
      si("Signal", SiSignal, "#3A76F0"),
      A.tor,
    ],
  },
  {
    name: "Development",
    items: [
      si("Bash", SiGnubash, "#8fd14f", "terminal"),
      A.sqlite,
      si("Docker", SiDocker, "#2496ED"),
      A.geany,
      si("Git Cola", SiGit, "#F05032"),
      si("GNU Emacs", SiGnuemacs, "#a083d6"),
      A.jupyter,
      A.neovim,
      si("Node.js", SiNodedotjs, "#5FA04E"),
      si("OpenJDK", SiOpenjdk, "#e8e8e8"),
      si("Python 3", SiPython, "#4b8bbe"),
      A.vim,
      A.vscodium,
    ],
  },
  {
    name: "Games",
    items: [
      md("Chess", MdSportsEsports, T.dark),
      md("Mahjongg", MdExtension, T.green),
      md("Mines", MdCasino, T.grey),
      md("Solitaire", MdCasino, T.red),
      md("Sudoku", MdGridView, T.blue),
      md("Tetravex", MdExtension, T.orange),
    ],
  },
  {
    name: "Graphics",
    items: [
      si("Blender", SiBlender, "#E87D0D"),
      md("Document Viewer", MdPictureAsPdf, T.red),
      si("GNU Image Manipulation Program", SiGimp, "#b8a98a"),
      md("Image Viewer", MdImage, T.teal),
      si("Inkscape", SiInkscape, "#ffffff"),
      si("Krita", SiKrita, "#3BABFF"),
      A.spectacle,
    ],
  },
  {
    name: "Help",
    items: [
      md("About Parrot", MdInfo, T.cyan, "about"),
      md("Help", MdHelp, T.blue),
      md("Manual Pages", MdMenuBook, T.grey),
      si("Parrot Documentation", SiParrotsecurity, "#15E0ED"),
      md("README.md", MdDescription, T.grey, "readme"),
    ],
  },
  {
    name: "Internet",
    items: [
      si("FileZilla", SiFilezilla, "#e53935"),
      A.firefox,
      si("OpenVPN", SiOpenvpn, "#EA7E20"),
      si("qBittorrent", SiQbittorrent, "#4a86d8"),
      si("Telegram", SiTelegram, "#26A5E4"),
      si("Thunderbird", SiThunderbird, "#0A84FF"),
      A.tor,
      si("Transmission", SiTransmission, "#e53935"),
      si("WireGuard", SiWireguard, "#d03a3a"),
    ],
  },
  {
    name: "Multimedia",
    items: [
      si("Audacity", SiAudacity, "#4a6cff"),
      md("Cheese", MdPhotoCamera, T.yellow),
      md("Kdenlive", MdVideocam, T.blue),
      si("mpv Media Player", SiMpv, "#b04fb0"),
      si("OBS Studio", SiObsstudio, "#ffffff"),
      md("Rhythmbox", MdMusicNote, T.orange),
      si("VLC media player", SiVlcmediaplayer, "#FF8800"),
    ],
  },
  {
    name: "Office",
    items: [
      md("Dictionary", MdMenuBook, T.grey),
      md("Document Viewer", MdPictureAsPdf, T.red),
      si("LibreOffice", SiLibreoffice, "#18A303"),
      md("LibreOffice Calc", MdTableChart, T.green),
      md("LibreOffice Impress", MdSlideshow, T.orange),
      md("LibreOffice Writer", MdDescription, T.blue),
      md("Notes", MdNotes, T.yellow),
    ],
  },
  {
    name: "Pentesting",
    items: [
      {
        name: "Most Used Tools",
        icon: MdDashboard,
        tile: T.cyan,
        children: [A.burp, A.john, A.msf, A.nmap, A.sqlmap, A.wireshark],
      },
      {
        name: "Information Gathering",
        icon: MdSearch,
        tile: T.blue,
        children: [
          md("dnsenum", MdDns, T.teal),
          A.maltego,
          A.nmap,
          A.recon,
          A.harvester,
          md("whois", MdPublic, T.grey),
          md("Zenmap", MdRadar, T.blue),
        ],
      },
      {
        name: "Vulnerability Analysis",
        icon: MdBugReport,
        tile: T.red,
        children: [
          md("Lynis", MdShield, T.green),
          md("Nikto", MdBugReport, T.red),
          md("OpenVAS", MdSecurity, T.green),
        ],
      },
      {
        name: "Web Application Analysis",
        icon: MdHttp,
        tile: T.orange,
        children: [
          A.burp,
          md("dirb", MdSearch, T.grey),
          md("ffuf", MdHttp, T.purple),
          A.zap,
          A.sqlmap,
          md("WPScan", MdHttp, T.blue),
        ],
      },
      {
        name: "Database Assessment",
        icon: MdStorage,
        tile: T.teal,
        children: [A.sqlite, A.sqlmap],
      },
      {
        name: "Password Attacks",
        icon: MdKey,
        tile: T.yellow,
        children: [
          md("CeWL", MdNotes, T.grey),
          A.hashcat,
          md("Hydra", MdKey, T.red),
          A.john,
        ],
      },
      {
        name: "Wireless Testing",
        icon: MdWifi,
        tile: T.green,
        children: [
          md("Aircrack-ng", MdWifi, T.green),
          md("Kismet", MdRadar, T.teal),
          md("Reaver", MdWifi, T.red),
          md("Wifite", MdWifi, T.blue),
        ],
      },
      {
        name: "Reverse Engineering",
        icon: MdDeveloperBoard,
        tile: T.purple,
        children: [
          md("Cutter", MdDeveloperBoard, T.blue),
          md("edb-debugger", MdBugReport, T.grey),
          A.ghidra,
          A.r2,
        ],
      },
      {
        name: "Exploitation Tools",
        icon: MdSecurity,
        tile: T.red,
        children: [
          md("Armitage", MdSecurity, T.blue),
          md("BeEF", MdPublic, T.orange),
          A.msf,
          md("SearchSploit", MdSearch, T.red),
        ],
      },
      {
        name: "Sniffing & Spoofing",
        icon: MdLan,
        tile: T.blue,
        children: [
          md("Bettercap", MdLan, T.red),
          md("Ettercap", MdLan, T.teal),
          md("Responder", MdLan, T.purple),
          A.wireshark,
        ],
      },
      {
        name: "Post Exploitation",
        icon: MdTerminal,
        tile: T.dark,
        children: [
          md("Mimikatz", MdKey, T.yellow),
          md("PowerSploit", MdTerminal, T.blue),
          md("Weevely", MdTerminal, T.green),
        ],
      },
      {
        name: "Forensics",
        icon: MdFingerprint,
        tile: T.teal,
        children: [
          md("Autopsy", MdFingerprint, T.blue),
          md("Binwalk", MdMemory, T.grey),
          md("Foremost", MdInsertDriveFile, T.orange),
          md("Volatility", MdMemory, T.red),
        ],
      },
      {
        name: "Reporting Tools",
        icon: MdQueryStats,
        tile: T.green,
        children: [
          md("CherryTree", MdNotes, T.red),
          md("Dradis", MdQueryStats, T.blue),
          md("Faraday", MdQueryStats, T.purple),
        ],
      },
    ],
  },
  {
    name: "Science & Math",
    items: [
      md("Calculator", MdCalculate, T.grey),
      si("GNU Octave", SiOctave, "#22a7d8"),
      A.jupyter,
      md("Maxima", MdFunctions, T.purple),
      si("R", SiR, "#4b8ad6"),
      md("Stellarium", MdScience, T.blue),
    ],
  },
  {
    name: "System",
    items: [
      md("Disks", MdStorage, T.grey),
      A.files,
      md("GParted", MdStorage, T.red),
      si("htop", SiHtop, "#22b14c"),
      A.terminal,
      md("Settings", MdSettings, T.blue),
      md("Synaptic Package Manager", MdApps, T.orange),
      md("System Monitor", MdMonitorHeart, T.green),
      md("Backups", MdBackup, T.teal),
      si("VirtualBox", SiVirtualbox, "#4f86e0"),
    ],
  },
  {
    name: "Utilities",
    items: [
      md("Ark", MdArchive, T.teal),
      md("Dasher", MdKeyboard, T.blue),
      A.sqlite,
      md("Emoji Selector", MdEmojiEmotions, T.yellow),
      A.geany,
      md("Kate", MdEdit, T.blue),
      A.calc,
      md("KFind", MdSearch, T.cyan),
      md("KWrite", MdEdit, T.red),
      A.metaclean,
      A.neovim,
      md("Onboard", MdKeyboard, T.grey),
      md("Onboard Settings", MdSettings, T.grey),
      md("Passwords and Keys", MdKey, T.yellow),
      A.spectacle,
      md("Sweeper", MdCleaningServices, T.orange),
      A.vim,
      A.vscodium,
    ],
  },
  {
    name: "Power / Session",
    items: [
      md("Lock Screen", MdLock, T.blue, "lock"),
      md("Log Out", MdLogout, T.yellow, "logout"),
      md("Suspend", MdBedtime, T.purple, "lock"),
      md("Restart", MdRestartAlt, T.orange, "reboot"),
      md("Shut Down", MdPowerSettingsNew, T.red, "shutdown"),
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Small building blocks                                              */
/* ------------------------------------------------------------------ */
export function AppIcon({ app, size = 16 }) {
  const Icon = app.icon;
  if (!Icon) return <span style={{ width: size, height: size }} />;
  if (app.tile) {
    return (
      <span
        className="pm-tile"
        style={{ width: size, height: size, background: app.tile }}
      >
        <Icon size={Math.round(size * 0.72)} color="#fff" />
      </span>
    );
  }
  return (
    <span className="pm-glyph" style={{ width: size, height: size }}>
      <Icon size={size} color={app.color || "#e0e0e0"} />
    </span>
  );
}

function Arrow() {
  return <MdArrowForward className="pm-arrow" size={13} />;
}

/** Flyout sub‑menu. Auto‑repositions itself to stay inside the viewport. */
function Flyout({ items, onLaunch, emptyText }) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(null);
  const hasChildren = items.some((i) => i.children);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    let x = 0;
    let y = 0;
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    if (r.bottom > vh - 6) y = vh - 6 - r.bottom;
    if (r.top + y < 36) y = 36 - r.top;
    if (r.right > vw - 4) x = vw - 4 - r.right;
    setOffset({ x, y });
  }, [items]);

  return (
    <div
      ref={ref}
      className={`pm-panel pm-flyout ${hasChildren ? "" : "pm-scroll"}`}
      style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
      onClick={(e) => e.stopPropagation()}
    >
      {items.length === 0 && <div className="pm-empty">{emptyText}</div>}
      {items.map((item, idx) => (
        <div
          key={item.name + idx}
          className={`pm-row ${active === idx ? "pm-active" : ""}`}
          onMouseEnter={() => setActive(idx)}
          onClick={(e) => {
            e.stopPropagation();
            if (item.children) setActive(idx);
            else onLaunch(item);
          }}
        >
          <AppIcon app={item} />
          <span className="pm-label">{item.name}</span>
          {item.children && <Arrow />}
          {item.children && active === idx && (
            <Flyout items={item.children} onLaunch={onLaunch} />
          )}
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Applications menu (KDE / Breeze‑dark look as in Parrot OS)        */
/* ------------------------------------------------------------------ */
export default function ParrotAppMenu({ onLaunch, recentApps = [], onClose }) {
  const [active, setActive] = useState(null);
  const [query, setQuery] = useState("");
  const searchRef = useRef(null);

  useEffect(() => {
    if (window.innerWidth >= 768) searchRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose?.();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Flatten every leaf application for searching
  const allApps = useMemo(() => {
    const map = new Map();
    const walk = (list) =>
      list.forEach((i) => {
        if (i.children) walk(i.children);
        else if (i.items) walk(i.items);
        else if (!map.has(i.name)) map.set(i.name, i);
      });
    walk(MENU);
    return [...map.values()].sort((a, b) => a.name.localeCompare(b.name));
  }, []);

  const results = query.trim()
    ? allApps.filter((a) =>
        a.name.toLowerCase().includes(query.trim().toLowerCase()),
      )
    : null;

  const recentFiles = [
    md("README.md", MdDescription, T.grey, "readme"),
  ];

  const topRows = [
    {
      key: "recent-apps",
      name: "Recent Applications",
      icon: MdHistory,
      items: recentApps,
      empty: "No recent applications",
    },
    {
      key: "recent-files",
      name: "Recent Files",
      icon: MdInsertDriveFile,
      items: recentFiles,
      empty: "No recent files",
    },
  ];

  const sessionBtns = [
    { title: "Lock Screen", icon: MdLock, cls: "pm-sbtn-blue", action: "lock" },
    { title: "Log Out", icon: MdRestartAlt, cls: "pm-sbtn-yellow", action: "logout" },
    { title: "Shut Down", icon: MdPowerSettingsNew, cls: "pm-sbtn-red", action: "shutdown" },
  ];

  return (
    <div
      className="pm-root pm-panel"
      onClick={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
    >
      <MenuStyles />

      {/* Left session strip */}
      <div className="pm-strip">
        {sessionBtns.map((b) => (
          <button
            key={b.title}
            id={`pm-session-${b.action}`}
            title={b.title}
            className={`pm-sbtn ${b.cls}`}
            onClick={() => onLaunch({ name: b.title, action: b.action })}
          >
            <b.icon size={14} />
          </button>
        ))}
      </div>

      {/* Main column */}
      <div className="pm-main">
        <div className="pm-list">
          {results ? (
            <div className="pm-results pm-scroll">
              {results.length === 0 && (
                <div className="pm-empty">No results for “{query}”</div>
              )}
              {results.map((app) => (
                <div
                  key={app.name}
                  className="pm-row"
                  onClick={() => onLaunch(app)}
                >
                  <AppIcon app={app} />
                  <span className="pm-label">{app.name}</span>
                </div>
              ))}
            </div>
          ) : (
            <>
              {topRows.map((r) => (
                <div
                  key={r.key}
                  className={`pm-row pm-row-cat ${r.items.length ? "" : "pm-dim"} ${
                    active === r.key ? "pm-active" : ""
                  }`}
                  onMouseEnter={() => setActive(r.key)}
                  onClick={() => setActive(r.key)}
                >
                  <span className="pm-label">{r.name}</span>
                  {active === r.key && (
                    <Flyout
                      items={r.items}
                      onLaunch={onLaunch}
                      emptyText={r.empty}
                    />
                  )}
                </div>
              ))}
              <div className="pm-gap" />
              {MENU.map((cat) => (
                <div
                  key={cat.name}
                  id={`pm-cat-${cat.name.replace(/[^a-z]/gi, "").toLowerCase()}`}
                  className={`pm-row pm-row-cat ${
                    active === cat.name ? "pm-active" : ""
                  }`}
                  onMouseEnter={() => setActive(cat.name)}
                  onClick={() => setActive(cat.name)}
                >
                  <span className="pm-label">{cat.name}</span>
                  <Arrow />
                  {active === cat.name && (
                    <Flyout items={cat.items} onLaunch={onLaunch} />
                  )}
                </div>
              ))}
            </>
          )}
        </div>

        {/* Search */}
        <div className="pm-search">
          <MdSearch size={14} className="pm-search-ico" />
          <input
            id="pm-search-input"
            ref={searchRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(null);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && results && results[0]) onLaunch(results[0]);
            }}
            placeholder="Search..."
            autoComplete="off"
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Places & System dropdowns (classic MATE top panel menus)           */
/* ------------------------------------------------------------------ */
export const PLACES = [
  md("Home Folder", MdHome, T.green, "files"),
  md("Desktop", MdDesktopWindows, T.blue, "files"),
  md("Documents", MdDescription, T.blue, "files"),
  md("Downloads", MdDownload, T.teal, "files"),
  md("Music", MdMusicNote, T.orange, "files"),
  md("Pictures", MdImage, T.purple, "files"),
  md("Videos", MdVideocam, T.red, "files"),
  { divider: true, name: "d1" },
  md("Computer", MdComputer, T.grey, "files"),
  md("Network", MdLan, T.cyan, "files"),
  md("Trash", MdDelete, T.grey, "files"),
];

export const SYSTEM = [
  md("Preferences", MdTune, T.blue),
  md("Administration", MdAdminPanelSettings, T.orange),
  md("Control Center", MdSettings, T.grey),
  { divider: true, name: "d1" },
  md("My Profile", MdPerson, T.cyan, "profile"),
  md("Help", MdHelp, T.blue, "readme"),
  md("About Parrot", MdInfo, T.cyan, "about"),
  { divider: true, name: "d2" },
  md("Lock Screen", MdLock, T.blue, "lock"),
  md("Log Out...", MdLogout, T.yellow, "logout"),
  md("Shut Down...", MdPowerSettingsNew, T.red, "shutdown"),
];

export function SimpleMenu({ items, onLaunch }) {
  return (
    <div
      className="pm-root pm-panel pm-simple"
      onClick={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
    >
      <MenuStyles />
      <div className="pm-main" style={{ width: 200 }}>
        <div className="pm-list">
          {items.map((it) =>
            it.divider ? (
              <div key={it.name} className="pm-divider" />
            ) : (
              <div
                key={it.name}
                className="pm-row"
                onClick={() => onLaunch(it)}
              >
                <AppIcon app={it} />
                <span className="pm-label">{it.name}</span>
              </div>
            ),
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Styles                                                             */
/* ------------------------------------------------------------------ */
function MenuStyles() {
  return (
    <style>{`
      @keyframes pmIn { from { opacity:0; transform:translateY(-4px) } to { opacity:1; transform:translateY(0) } }
      @keyframes pmFly { from { opacity:0 } to { opacity:1 } }

      .pm-panel {
        background: rgba(42,46,50,0.98);
        border: 1px solid #45494e;
        border-radius: 3px;
        box-shadow: 0 8px 24px rgba(0,0,0,0.6), 0 0 0 1px rgba(0,0,0,0.4);
        color: #eff0f1;
        font-family: 'Noto Sans', 'Segoe UI', Ubuntu, 'Inter', sans-serif;
        font-size: 12.5px;
      }
      .pm-root {
        position: absolute; top: calc(100% + 3px); left: 2px;
        display: flex; z-index: 200;
        animation: pmIn .14s ease-out;
      }
      .pm-strip {
        width: 32px; padding: 8px 0;
        display: flex; flex-direction: column; align-items: center; gap: 8px;
        border-right: 1px solid #3a3e42;
        background: rgba(0,0,0,0.12);
      }
      .pm-sbtn {
        width: 22px; height: 22px; border-radius: 50%;
        display: flex; align-items: center; justify-content: center;
        color: #fff; border: 1.5px solid rgba(255,255,255,0.85);
        box-shadow: 0 1px 3px rgba(0,0,0,.6), inset 0 1px 1px rgba(255,255,255,.35);
        cursor: pointer; transition: transform .12s, filter .12s;
      }
      .pm-sbtn:hover { transform: scale(1.12); filter: brightness(1.15); }
      .pm-sbtn-blue   { background: radial-gradient(circle at 35% 30%, #6ec1ff, #1565c0); }
      .pm-sbtn-yellow { background: radial-gradient(circle at 35% 30%, #ffe680, #f0a500); }
      .pm-sbtn-red    { background: radial-gradient(circle at 35% 30%, #ff7a7a, #c62828); }

      .pm-main { width: 196px; display: flex; flex-direction: column; padding: 4px 0 6px; }
      .pm-list { display: flex; flex-direction: column; padding: 0 4px; }
      .pm-gap { height: 6px; }
      .pm-divider { height: 1px; background: #3d4146; margin: 4px 6px; }

      .pm-row {
        position: relative;
        display: flex; align-items: center; gap: 8px;
        height: 24px; padding: 0 8px;
        border: 1px solid transparent; border-radius: 2px;
        cursor: default; white-space: nowrap; user-select: none;
      }
      .pm-row-cat { padding-left: 6px; }
      .pm-row:hover, .pm-row.pm-active {
        background: linear-gradient(180deg, rgba(95,145,60,.45), rgba(70,115,45,.45));
        border-color: #5f8f3e;
      }
      .pm-row.pm-dim > .pm-label { color: #8a8f94; }
      .pm-label { flex: 1; overflow: hidden; text-overflow: ellipsis; }
      .pm-arrow { color: #c8cbce; flex-shrink: 0; }
      .pm-row:hover .pm-arrow, .pm-row.pm-active .pm-arrow { color: #fff; }

      .pm-flyout {
        position: absolute; left: calc(100% + 5px); top: -5px;
        min-width: 200px; padding: 4px;
        animation: pmFly .1s ease-out;
        z-index: 210;
      }
      .pm-scroll { max-height: calc(100vh - 44px); overflow-y: auto; }
      .pm-results { max-height: min(430px, calc(100vh - 120px)); }
      .pm-scroll::-webkit-scrollbar { width: 6px; }
      .pm-scroll::-webkit-scrollbar-thumb { background: #555a5f; border-radius: 3px; }
      .pm-empty { padding: 6px 10px; color: #8a8f94; font-style: italic; white-space: nowrap; }

      .pm-tile {
        display: inline-flex; align-items: center; justify-content: center;
        border-radius: 3px; flex-shrink: 0;
        box-shadow: inset 0 1px 0 rgba(255,255,255,.25), 0 1px 1px rgba(0,0,0,.4);
      }
      .pm-glyph { display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }

      .pm-search {
        position: relative; margin: 8px 6px 0;
      }
      .pm-search input {
        width: 100%; height: 26px;
        background: #1f2225; color: #eff0f1;
        border: 1px solid #4a4f54; border-radius: 3px;
        padding: 0 8px 0 26px; outline: none; font-size: 12px;
        transition: border-color .15s, box-shadow .15s;
      }
      .pm-search input:focus { border-color: #3daee9; box-shadow: 0 0 0 1px rgba(61,174,233,.35); }
      .pm-search input::placeholder { color: #8a8f94; }
      .pm-search-ico { position: absolute; left: 8px; top: 6px; color: #9aa0a6; }

      .pm-simple .pm-main { padding: 4px 0; }
    `}</style>
  );
}
