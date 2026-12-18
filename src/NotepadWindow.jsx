import {
  useState,
  useRef,
  useEffect,
  useLayoutEffect,
  useCallback,
  useMemo,
} from "react";
import WindowFrame from "./WindowFrame";

/* ------------------------------------------------------------------ */
/*  Isi README.md (panduan desktop + detail halaman About / My Profile) */
/* ------------------------------------------------------------------ */
const README_TEXT = [
  "=================================================================",
  "  README.md - PARROT OS DESKTOP GUIDE (Kholis Portfolio)",
  "=================================================================",
  "",
  "Welcome! This is an interactive Parrot OS desktop. Everything",
  "here is my portfolio (Kholis / Mr.Key), built to feel like a",
  "real operating system. Click icons, open windows, drag them,",
  "minimize or maximize them - just like using a normal computer.",
  "",
  "This Notepad is fully functional too. You can type, save,",
  "search, replace text, and more (see section 6).",
  "",
  "",
  "-----------------------------------------------------------------",
  " 1. TOP PANEL (TASKBAR)",
  "-----------------------------------------------------------------",
  "[Parrot Logo]  Opens the Applications menu.",
  "[Applications] A list of all the apps you can open.",
  "[Places]       Location shortcuts, like on the MATE desktop.",
  "[System]       System menu: Lock Screen, Log Out, Reboot,",
  "               Shutdown, and About. Lock/Log Out/Reboot/Shutdown",
  "               take you back to the start (login) page.",
  "               About shows a notification in the top-right",
  "               corner.",
  "[Quick icons]  Firefox, Terminal, and Files in one click.",
  "[Small icons]  Minimized windows appear in this panel; click",
  "               one to bring the window back.",
  "[Right side]   Volume, Bluetooth, screen brightness, WiFi,",
  "               battery, 4 workspaces, clock, and the Show",
  "               Desktop button to hide all windows.",
  "",
  "",
  "-----------------------------------------------------------------",
  " 2. DESKTOP ICONS",
  "-----------------------------------------------------------------",
  "[*] README.md",
  "    This window. It contains the guide and portfolio details.",
  "",
  "[*] Terminal",
  "    A simulated Parrot terminal (user: pi, host: parrot).",
  "    Commands: help, neofetch, whoami, id, hostname, uname, pwd,",
  "    ls, cd, cat, mkdir, touch, rm, echo, date, uptime, free,",
  "    lscpu, ip, ifconfig, ping, history, clear, sudo, su, exit.",
  "    Become root: sudo su or su (password: toor).",
  "    Keys: Tab (autocomplete), up/down arrows (history),",
  "    Ctrl+L (clear screen), Ctrl+C (cancel).",
  "    Type  startx  to enter the My Profile page.",
  "",
  "[*] Files",
  "    A file manager for browsing folders and files.",
  "",
  "[*] Firefox ESR",
  "    A simulated browser. It shows the visitor's location",
  "    (geolocation).",
  "",
  "[*] OSINT",
  "    A name search tool (name recon). Enter a full name and it",
  "    shows username variations, guessed accounts on Instagram,",
  "    X, LinkedIn, GitHub, and web search results (Brave).",
  "    There is a daily scan limit. The same name does not always",
  "    mean the same person, so results are only estimates.",
  "",
  "[*] TryHackMe",
  "    My TryHackMe profile: Kholis [0xD][GOD], rank 31354",
  "    (top 1%), 21 badges, 11-day streak, 120 rooms completed.",
  "    Social links: LinkedIn and GitHub.",
  "",
  "[*] HackTheBox",
  "    My HackTheBox profile: MR.Key, global rank #3546,",
  "    final score 65, 11 user owns, 12 system owns, 50%",
  "    progress toward Pro Hacker.",
  "",
  "[*] My Profile",
  "    Opens the About Me page (full details in section 3).",
  "",
  "Every window has minimize, maximize, and close buttons in the",
  "top-right corner, and can be moved by dragging its title bar.",
  "",
  "",
  "-----------------------------------------------------------------",
  " 3. MY PROFILE PAGE DETAILS (ABOUT ME)",
  "-----------------------------------------------------------------",
  "This page is all about me. To open it, click the My Profile",
  "icon, or type  startx  in the Terminal. The content runs from",
  "top to bottom (scroll to explore):",
  "",
  "3.1 HERO (opening section)",
  "  - Left: my 3D avatar with falling binary 0s and 1s and a",
  "    rotating cyber mask. Move the mouse for a parallax effect,",
  "    drag to rotate. If the 3D model fails to load, it is",
  "    automatically replaced with a profile photo.",
  "  - Click the avatar area: a 'Your Location' card appears with",
  "    the visitor's IP, city, and country.",
  "  - Right: the CLEARANCE: GRANTED badge, the name Mr.Key (hover",
  "    over the letters to unblur them), then a description:",
  "    an Information Systems student at Horizon University",
  "    Indonesia focused on building scalable, fast, and secure",
  "    web applications. Experienced in frontend and backend with",
  "    PHP (Laravel / CodeIgniter 4), JavaScript (React, Node.js,",
  "    Express), PostgreSQL and MySQL databases, and interested",
  "    in cybersecurity.",
  "  - The [ DOWNLOAD_CV ] button downloads my CV (Kholis_CV.pdf).",
  "  - The music button at the bottom right: PLAY / MUTED /",
  "    SOUND ON controls the background music.",
  "",
  "3.2 MY EXPERIENCE (Journey and Insights)",
  "  - A summary of my journey with an interactive dither",
  "    animation.",
  "  - The 'See all' button opens a list of experiences and",
  "    activities: title, date, description, auto-sliding photos,",
  "    and a 'See more' button linking to related pages.",
  "",
  "3.3 PROJECT HIGHLIGHTS (2023 - 2026)",
  "  - Three featured projects as cards: image, title, my role,",
  "    short description, and tech stack.",
  "  - [ SEE_DETAIL ] opens the details: large image, role, tech",
  "    stack, full description, Visit Site button, GitHub and",
  "    Live URL links, plus extra auto-sliding banners.",
  "  - If there are more than three projects, a",
  "    [ VIEW_ALL_PROJECTS ] button shows them all on one page.",
  "",
  "3.4 TECH KNOWLEDGE",
  "  - A cluster of technology icons that spread out when you",
  "    hover the mouse over them.",
  "  - Skill lists by category (Frontend, Backend, Others).",
  "  - 'See all' opens a full, searchable list, including a",
  "    'Since' label (the year I started using each skill).",
  "",
  "3.5 CERTIFICATES",
  "  - One main certificate (image, name, year, issuer,",
  "    description), the total number of certificates, and years",
  "    active (5 years).",
  "  - Click the certificate image to open the original file.",
  "  - Below it is a grid of other certificates. Click one to",
  "    make it the main certificate. [ VIEW_MORE ] shows all of",
  "    them, [ VIEW_LESS ] collapses the list again.",
  "",
  "3.6 LET US CONNECT",
  "  - Contact form: enter your email and message, then click",
  "    'Send Message'. The message goes to my personal email.",
  "  - On the right side there is an animated Penrose triangle.",
  "",
  "Project, certificate, experience, and skill data come from a",
  "database and are managed through the Admin Panel, so the",
  "content can change without editing the page code.",
  "",
  "",
  "-----------------------------------------------------------------",
  " 4. ABOUT ME IN BRIEF",
  "-----------------------------------------------------------------",
  "Name   : Kholis Kamaluddin Wahib (Mr.Key)",
  "Study  : Information Systems, Horizon University Indonesia",
  "Focus  : Full Stack Web Developer, Penetration Tester,",
  "         Red Team (CTF)",
  "Stack  : React, Three.js, Node.js, Express, PostgreSQL, MySQL,",
  "         CodeIgniter 4, Laravel",
  "",
  "",
  "-----------------------------------------------------------------",
  " 5. QUICK TIPS",
  "-----------------------------------------------------------------",
  "- Want to see the portfolio right away? Click My Profile.",
  "- Like terminals? Open Terminal, type help, then startx.",
  "- Want to try some tools? Open OSINT or Firefox ESR.",
  "- Want to see my achievements? Open TryHackMe and HackTheBox.",
  "",
  "",
  "-----------------------------------------------------------------",
  " 6. NOTEPAD FEATURES",
  "-----------------------------------------------------------------",
  "File      : New, Open, Save, Save As, Print, Close, Quit.",
  "Edit      : Undo, Redo, Cut, Copy, Paste, Delete, Select All.",
  "View      : Word Wrap, Line Numbers, Status Bar, Zoom.",
  "Search    : Find, Find Next/Previous, Replace, Go to Line.",
  "Tools     : Word Count, date/time, UPPERCASE, lowercase,",
  "            Title Case, sort lines, remove duplicate lines,",
  "            trim trailing spaces.",
  "Documents : Multiple documents at once, in tabs.",
  "Help      : Guide, shortcut list, About.",
  "",
  "Feel free to edit this text. Changes do not modify the",
  "original file; use File > Save to download a copy.",
  "",
  "--- The end. Enjoy exploring! ---",
].join("\n");

/* ------------------------------ helpers ------------------------------ */
let docCounter = 1;
const makeDoc = (name, content = "", saved = content) => ({
  id: `doc-${docCounter++}`,
  name,
  content,
  saved,
});

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const escapeHtml = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const toTitleCase = (s) =>
  s.toLowerCase().replace(/(^|\s)(\S)/g, (_, a, b) => a + b.toUpperCase());

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

/* ------------------------------------------------------------------ */
/*  Ukuran jendela responsif (HP / tablet / desktop)                   */
/* ------------------------------------------------------------------ */
const TASKBAR_H = 32; // tinggi panel atas Parrot OS (h-[32px])

const computeNotepadSize = () => {
  if (typeof window === "undefined") return { width: 836, height: 710 };
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const usableH = Math.max(280, vh - TASKBAR_H - 12);

  let width;
  let height;
  if (vw < 640) {
    // HP
    width = vw - 16;
    height = clamp(usableH * 0.78, 320, usableH);
  } else if (vw < 1024) {
    // Tablet
    width = clamp(vw * 0.85, 520, 760);
    height = clamp(usableH * 0.76, 380, usableH);
  } else {
    // Desktop
    width = clamp(vw * 0.44, 640, 900);
    height = clamp(usableH * 0.82, 460, 760);
  }
  width = Math.round(Math.min(width, vw - 8));
  height = Math.round(Math.min(height, usableH));
  return { width, height };
};

/* CSS yang memaksa ukuran jendela (menang atas style inline WindowFrame) */
const FRAME_STYLE_ID = "notepad-frame-fit-style";
const FRAME_CLASS = "np-fit";
const ensureFrameStyle = () => {
  if (typeof document === "undefined") return;
  if (document.getElementById(FRAME_STYLE_ID)) return;
  const st = document.createElement("style");
  st.id = FRAME_STYLE_ID;
  st.textContent = `.${FRAME_CLASS}{
    width: var(--np-w) !important;
    height: var(--np-h) !important;
    min-width: 0 !important;
    min-height: 0 !important;
    max-width: none !important;
    max-height: none !important;
  }`;
  document.head.appendChild(st);
};

/*
 * Mencari elemen jendela: ancestor absolute / fixed TERLUAR yang
 * bukan layar penuh (root desktop yang fixed inset-0 dilewati).
 */
const findFrameEl = (start) => {
  let el = start?.parentElement;
  let found = null;
  while (el && el !== document.body) {
    const pos = window.getComputedStyle(el).position;
    if (pos === "absolute" || pos === "fixed") {
      const r = el.getBoundingClientRect();
      const full =
        r.width >= window.innerWidth - 2 && r.height >= window.innerHeight - 2;
      if (!full) found = el;
    }
    el = el.parentElement;
  }
  return found;
};

/*
 * Memasang ukuran responsif ke elemen jendela lewat CSS class !important.
 * - Berjalan di useLayoutEffect (sebelum browser menggambar).
 * - Dicek ulang berkala ±1,5 detik pertama, karena WindowFrame bisa
 *   menaruh ukuran / posisinya sedikit terlambat.
 * - Maximize & restore tetap dihormati.
 */
const useFrameSize = (markerRef, manager) => {
  const managerRef = useRef(manager);
  managerRef.current = manager;

  useLayoutEffect(() => {
    ensureFrameStyle();

    let frame = null;
    let centered = false;
    let wasMax = false;
    let touched = false; // user sudah menyeret jendela
    let disposed = false;
    const timers = [];

    const setProp = (name, value) => {
      if (frame.style.getPropertyValue(name) !== value)
        frame.style.setProperty(name, value);
    };

    const isMaximized = () => {
      const flag = managerRef.current?.windows?.notepad?.maximized;
      if (flag) return true;
      const wInline = frame.style.width || "";
      const hInline = frame.style.height || "";
      const big = (v, total) => {
        if (!v) return false;
        if (v.includes("100%") || v.includes("100vw") || v.includes("100vh"))
          return true;
        const n = parseFloat(v);
        return v.endsWith("px") && n >= total - 6;
      };
      return (
        big(wInline, window.innerWidth) &&
        big(hInline, window.innerHeight - TASKBAR_H)
      );
    };

    const center = () => {
      if (frame.style.translate !== "none") frame.style.translate = "none";
      const r = frame.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return false; // animasi / minimize
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const left = Math.max(4, (vw - r.width) / 2);
      const top = TASKBAR_H + Math.max(4, (vh - TASKBAR_H - r.height) / 2);
      const dx = Math.round(left - r.left);
      const dy = Math.round(top - r.top);
      frame.style.translate = `${dx}px ${dy}px`;
      return true;
    };

    const evaluate = () => {
      if (disposed) return;
      if (!frame || !frame.isConnected) {
        frame = findFrameEl(markerRef.current);
        if (!frame) return;
        centered = false;
      }

      const { width, height } = computeNotepadSize();
      setProp("--np-w", `${width}px`);
      setProp("--np-h", `${height}px`);

      if (isMaximized()) {
        if (frame.classList.contains(FRAME_CLASS))
          frame.classList.remove(FRAME_CLASS);
        if (frame.style.translate && frame.style.translate !== "none")
          frame.style.translate = "none";
        wasMax = true;
        return;
      }

      if (!frame.classList.contains(FRAME_CLASS))
        frame.classList.add(FRAME_CLASS);

      if (!centered || wasMax) {
        if (center()) {
          centered = true;
          wasMax = false;
        }
      }
    };

    const recenter = () => {
      centered = false;
      evaluate();
    };

    // 1) langsung, sebelum paint
    evaluate();

    // 2) cek ulang berkala saat WindowFrame masih menaruh posisinya
    let ticks = 0;
    const poll = setInterval(() => {
      ticks += 1;
      if (!touched && ticks <= 15) centered = false; // pusatkan ulang
      evaluate();
      if (ticks >= 15) clearInterval(poll);
    }, 100);
    timers.push(poll);

    // 3) pantau perubahan style/class (maximize, restore, dll.)
    let observer = null;
    const attach = () => {
      if (!frame || observer) return;
      observer = new MutationObserver(() => evaluate());
      observer.observe(frame, {
        attributes: true,
        attributeFilter: ["style", "class"],
      });
    };
    attach();
    const attachTimer = setTimeout(attach, 150);
    timers.push(attachTimer);

    const onPointerDown = () => {
      touched = true;
    };
    frame?.addEventListener("pointerdown", onPointerDown);

    const onClick = () => timers.push(setTimeout(evaluate, 80));
    frame?.addEventListener("click", onClick);

    window.addEventListener("resize", recenter);
    window.addEventListener("orientationchange", recenter);

    return () => {
      disposed = true;
      timers.forEach((t) => {
        clearTimeout(t);
        clearInterval(t);
      });
      observer?.disconnect();
      window.removeEventListener("resize", recenter);
      window.removeEventListener("orientationchange", recenter);
      frame?.removeEventListener("pointerdown", onPointerDown);
      frame?.removeEventListener("click", onClick);
      if (frame) {
        frame.classList.remove(FRAME_CLASS);
        frame.style.removeProperty("--np-w");
        frame.style.removeProperty("--np-h");
        frame.style.translate = "";
      }
    };
  }, [markerRef]);
};

const SHORTCUTS = [
  ["Alt+N", "Dokumen baru"],
  ["Ctrl+O", "Buka berkas"],
  ["Ctrl+S", "Simpan (unduh)"],
  ["Ctrl+Shift+S", "Simpan sebagai"],
  ["Ctrl+Z / Ctrl+Y", "Undo / Redo"],
  ["Ctrl+F", "Cari"],
  ["Ctrl+H", "Ganti"],
  ["F3 / Shift+F3", "Cari berikutnya / sebelumnya"],
  ["Ctrl+G", "Pergi ke baris"],
  ["Ctrl + / Ctrl -", "Perbesar / perkecil teks"],
  ["Ctrl+0", "Ukuran teks normal"],
  ["Tab", "Sisipkan tab"],
  ["Esc", "Tutup menu, pencarian, atau dialog"],
];

/* ------------------------------ component ------------------------------ */
export default function NotepadWindow({ manager }) {
  const markerRef = useRef(null);
  useFrameSize(markerRef, manager);
  const initialSize = useMemo(() => computeNotepadSize(), []);

  const [docs, setDocs] = useState(() => [
    makeDoc("README.md", README_TEXT, README_TEXT),
  ]);
  const [activeId, setActiveId] = useState(null);
  const active = docs.find((d) => d.id === activeId) || docs[0];

  const [wrap, setWrap] = useState(false);
  const [lineNumbers, setLineNumbers] = useState(true);
  const [statusBar, setStatusBar] = useState(true);
  const [fontSize, setFontSize] = useState(() =>
    typeof window !== "undefined" && window.innerWidth < 640 ? 10 : 12,
  );
  const baseFont = useRef(fontSize);

  const [openMenu, setOpenMenu] = useState(null);
  const [findOpen, setFindOpen] = useState(false);
  const [gotoOpen, setGotoOpen] = useState(false);
  const [findText, setFindText] = useState("");
  const [replaceText, setReplaceText] = useState("");
  const [matchCase, setMatchCase] = useState(false);
  const [gotoValue, setGotoValue] = useState("");
  const [dialog, setDialog] = useState(null); // "about" | "shortcuts" | "wordcount"
  const [cursor, setCursor] = useState({ line: 1, col: 1 });
  const [status, setStatus] = useState("");

  const taRef = useRef(null);
  const gutterRef = useRef(null);
  const menuBarRef = useRef(null);
  const fileInputRef = useRef(null);
  const findInputRef = useRef(null);
  const gotoInputRef = useRef(null);
  const histRef = useRef({});
  const untitled = useRef(1);
  const statusTimer = useRef(null);

  const modified = active.content !== active.saved;
  const lineHeight = fontSize * 1.6;

  /* ---------- status helper ---------- */
  const flash = useCallback((msg) => {
    setStatus(msg);
    clearTimeout(statusTimer.current);
    statusTimer.current = setTimeout(() => setStatus(""), 3000);
  }, []);
  useEffect(() => () => clearTimeout(statusTimer.current), []);

  /* ---------- editor focus / selection ---------- */
  const focusEditor = () =>
    requestAnimationFrame(() => taRef.current?.focus({ preventScroll: true }));
  const setSel = (a, b = a) =>
    requestAnimationFrame(() => {
      const ta = taRef.current;
      if (!ta) return;
      ta.focus({ preventScroll: true });
      ta.setSelectionRange(a, b);
    });
  // Membaca langsung dari textarea agar tidak memakai teks lama (stale)
  const scrollToIndex = (idx) => {
    const ta = taRef.current;
    if (!ta) return;
    const line = ta.value.slice(0, idx).split("\n").length - 1;
    ta.scrollTop = Math.max(0, line * lineHeight - ta.clientHeight / 2);
  };
  const updateCursor = (ta) => {
    const before = ta.value.slice(0, ta.selectionStart);
    setCursor({
      line: before.split("\n").length,
      col: ta.selectionStart - before.lastIndexOf("\n"),
    });
  };

  /* ---------- history (undo / redo) ---------- */
  const hist = (id) =>
    (histRef.current[id] ||= { past: [], future: [], last: 0 });

  const rawSet = (text) =>
    setDocs((ds) =>
      ds.map((d) => (d.id === active.id ? { ...d, content: text } : d)),
    );

  const updateContent = (text, force = false) => {
    const h = hist(active.id);
    const now = Date.now();
    if (force || now - h.last > 700 || h.past.length === 0) {
      h.past.push(active.content);
      if (h.past.length > 300) h.past.shift();
    }
    h.last = force ? 0 : now;
    h.future = [];
    rawSet(text);
  };

  const undo = () => {
    const h = hist(active.id);
    if (!h.past.length) return flash("Tidak ada yang bisa di-undo");
    h.future.push(active.content);
    h.last = 0;
    rawSet(h.past.pop());
  };
  const redo = () => {
    const h = hist(active.id);
    if (!h.future.length) return flash("Tidak ada yang bisa di-redo");
    h.past.push(active.content);
    h.last = 0;
    rawSet(h.future.pop());
  };

  /* ---------- edit operations ---------- */
  const replaceSelection = (text) => {
    const ta = taRef.current;
    if (!ta) return;
    const s = ta.selectionStart;
    const e = ta.selectionEnd;
    updateContent(
      active.content.slice(0, s) + text + active.content.slice(e),
      true,
    );
    setSel(s + text.length);
  };

  const getSelected = () => {
    const ta = taRef.current;
    return ta ? active.content.slice(ta.selectionStart, ta.selectionEnd) : "";
  };

  const doCopy = async () => {
    const t = getSelected();
    if (!t) return flash("Tidak ada teks yang dipilih");
    try {
      await navigator.clipboard.writeText(t);
      flash("Disalin");
    } catch {
      flash("Izin clipboard ditolak. Gunakan Ctrl+C");
    }
  };
  const doCut = async () => {
    const t = getSelected();
    if (!t) return flash("Tidak ada teks yang dipilih");
    try {
      await navigator.clipboard.writeText(t);
      replaceSelection("");
      flash("Dipotong");
    } catch {
      flash("Izin clipboard ditolak. Gunakan Ctrl+X");
    }
  };
  const doPaste = async () => {
    try {
      replaceSelection(await navigator.clipboard.readText());
    } catch {
      flash("Izin clipboard ditolak. Gunakan Ctrl+V");
    }
  };
  const doDelete = () => {
    const ta = taRef.current;
    if (!ta) return;
    if (ta.selectionStart !== ta.selectionEnd) return replaceSelection("");
    const s = ta.selectionStart;
    if (s >= active.content.length) return;
    updateContent(
      active.content.slice(0, s) + active.content.slice(s + 1),
      true,
    );
    setSel(s);
  };
  const doSelectAll = () => {
    const ta = taRef.current;
    ta?.focus({ preventScroll: true });
    ta?.select();
  };

  /* ---------- tools ---------- */
  const transform = (fn, label) => {
    const ta = taRef.current;
    if (!ta) return;
    const s = ta.selectionStart;
    const e = ta.selectionEnd;
    const hasSel = e > s;
    const src = hasSel ? active.content.slice(s, e) : active.content;
    const out = fn(src);
    updateContent(
      hasSel ? active.content.slice(0, s) + out + active.content.slice(e) : out,
      true,
    );
    if (hasSel) setSel(s, s + out.length);
    flash(`${label} (${hasSel ? "teks terpilih" : "seluruh dokumen"})`);
  };
  const sortLines = (desc) => (t) => {
    const arr = t.split("\n").sort((a, b) => a.localeCompare(b, "id"));
    return (desc ? arr.reverse() : arr).join("\n");
  };
  const dedupe = (t) => [...new Set(t.split("\n"))].join("\n");
  const trimTrailing = (t) => t.replace(/[ \t]+$/gm, "");
  const insertDateTime = () =>
    replaceSelection(new Date().toLocaleString("id-ID"));

  const stats = useMemo(() => {
    const c = active.content;
    const words = c.trim() ? c.trim().split(/\s+/).length : 0;
    return {
      lines: c.split("\n").length,
      words,
      chars: c.length,
      charsNoSpace: c.replace(/\s/g, "").length,
    };
  }, [active.content]);

  /* ---------- documents ---------- */
  const addDoc = (name, content = "", saved = content) => {
    const d = makeDoc(name, content, saved);
    setDocs((ds) => [...ds, d]);
    setActiveId(d.id);
    setFindOpen(false);
    setGotoOpen(false);
    focusEditor();
    return d;
  };
  const newDoc = () => addDoc(`Untitled ${untitled.current++}`, "", "");

  const switchDoc = (id) => {
    setActiveId(id);
    focusEditor();
  };
  const cycleDoc = (dir) => {
    const i = docs.findIndex((d) => d.id === active.id);
    switchDoc(docs[(i + dir + docs.length) % docs.length].id);
  };
  const closeDoc = (id = active.id) => {
    const d = docs.find((x) => x.id === id);
    if (!d) return;
    if (
      d.content !== d.saved &&
      !window.confirm(`"${d.name}" belum disimpan. Tutup tanpa menyimpan?`)
    )
      return;
    delete histRef.current[id];
    if (docs.length === 1) {
      const n = makeDoc(`Untitled ${untitled.current++}`, "", "");
      setDocs([n]);
      setActiveId(n.id);
      return;
    }
    const idx = docs.findIndex((x) => x.id === id);
    const rest = docs.filter((x) => x.id !== id);
    setDocs(rest);
    if (id === active.id) setActiveId(rest[Math.min(idx, rest.length - 1)].id);
  };
  const openReadme = () => {
    const ex = docs.find((d) => d.name === "README.md");
    if (ex) switchDoc(ex.id);
    else addDoc("README.md", README_TEXT, README_TEXT);
  };

  /* ---------- file ---------- */
  const download = (name, content) => {
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const withExt = (name) => (/\.[^.]+$/.test(name) ? name : `${name}.txt`);
  const markSaved = (name) =>
    setDocs((ds) =>
      ds.map((d) =>
        d.id === active.id ? { ...d, name, saved: d.content } : d,
      ),
    );
  const save = () => {
    const name = withExt(active.name);
    download(name, active.content);
    markSaved(name);
    flash(`Disimpan: ${name} (cek folder Downloads)`);
  };
  const saveAs = () => {
    const input = window.prompt("Simpan sebagai:", withExt(active.name));
    if (!input || !input.trim()) return;
    const name = withExt(input.trim());
    download(name, active.content);
    markSaved(name);
    flash(`Disimpan: ${name}`);
  };
  const onFilesChosen = (e) => {
    Array.from(e.target.files || []).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () =>
        addDoc(file.name, String(reader.result), String(reader.result));
      reader.onerror = () => flash(`Gagal membuka ${file.name}`);
      reader.readAsText(file);
    });
    e.target.value = "";
  };
  const printDoc = () => {
    const w = window.open("", "_blank");
    if (!w) return flash("Pop-up diblokir browser");
    w.document.write(
      `<title>${escapeHtml(active.name)}</title><pre style="font:13px/1.5 monospace;white-space:pre-wrap">${escapeHtml(active.content)}</pre>`,
    );
    w.document.close();
    w.focus();
    w.print();
  };
  const quit = () => {
    if (
      docs.some((d) => d.content !== d.saved) &&
      !window.confirm("Ada dokumen yang belum disimpan. Tutup Notepad?")
    )
      return;
    manager.closeWindow("notepad");
  };

  /* ---------- find / replace / goto ---------- */
  const matchCount = useMemo(() => {
    if (!findText) return 0;
    const re = new RegExp(escapeRe(findText), matchCase ? "g" : "gi");
    return (active.content.match(re) || []).length;
  }, [findText, matchCase, active.content]);

  const openFind = () => {
    const sel = getSelected();
    if (sel && !sel.includes("\n") && sel.length < 80) setFindText(sel);
    setGotoOpen(false);
    setFindOpen(true);
    requestAnimationFrame(() => {
      findInputRef.current?.focus();
      findInputRef.current?.select();
    });
  };
  const openGoto = () => {
    setFindOpen(false);
    setGotoOpen(true);
    requestAnimationFrame(() => gotoInputRef.current?.focus());
  };

  // Memakai ta.value (bukan active.content) supaya selalu sinkron
  // dengan isi textarea, termasuk tepat setelah Replace.
  const findNext = (dir = 1) => {
    const ta = taRef.current;
    if (!ta || !findText) return;
    const text = ta.value;
    const hay = matchCase ? text : text.toLowerCase();
    const needle = matchCase ? findText : findText.toLowerCase();
    let idx;
    if (dir === 1) {
      idx = hay.indexOf(needle, ta.selectionEnd);
      if (idx < 0) idx = hay.indexOf(needle);
    } else {
      const from = ta.selectionStart - 1;
      idx = from < 0 ? -1 : hay.lastIndexOf(needle, from);
      if (idx < 0) idx = hay.lastIndexOf(needle);
    }
    if (idx < 0) return flash(`"${findText}" tidak ditemukan`);
    ta.setSelectionRange(idx, idx + findText.length);
    scrollToIndex(idx);
    updateCursor(ta);
  };

  const replaceOne = () => {
    const ta = taRef.current;
    if (!ta || !findText) return;
    const sel = active.content.slice(ta.selectionStart, ta.selectionEnd);
    const same = matchCase
      ? sel === findText
      : sel.toLowerCase() === findText.toLowerCase();
    if (same) {
      const s = ta.selectionStart;
      updateContent(
        active.content.slice(0, s) +
          replaceText +
          active.content.slice(ta.selectionEnd),
        true,
      );
      requestAnimationFrame(() => {
        const t = taRef.current;
        if (!t) return;
        t.setSelectionRange(s + replaceText.length, s + replaceText.length);
        findNext(1);
      });
    } else {
      findNext(1);
    }
  };
  const replaceAll = () => {
    if (!findText) return;
    const re = new RegExp(escapeRe(findText), matchCase ? "g" : "gi");
    const n = (active.content.match(re) || []).length;
    if (!n) return flash(`"${findText}" tidak ditemukan`);
    updateContent(
      active.content.replace(re, () => replaceText),
      true,
    );
    flash(`${n} kecocokan diganti`);
  };
  const goToLine = () => {
    const n = parseInt(gotoValue, 10);
    const lines = active.content.split("\n");
    if (!n || n < 1 || n > lines.length)
      return flash(`Nomor baris harus 1 - ${lines.length}`);
    const idx = lines.slice(0, n - 1).reduce((a, l) => a + l.length + 1, 0);
    setGotoOpen(false);
    scrollToIndex(idx);
    setSel(idx);
  };

  /* ---------- zoom ---------- */
  const zoom = (d) => setFontSize((f) => Math.min(28, Math.max(7, f + d)));
  const zoomReset = () => setFontSize(baseFont.current);

  /* ---------- menu definitions ---------- */
  const menus = {
    File: [
      { label: "New", key: "Alt+N", run: newDoc },
      {
        label: "Open...",
        key: "Ctrl+O",
        run: () => fileInputRef.current?.click(),
        noFocus: true,
      },
      "-",
      { label: "Save", key: "Ctrl+S", run: save },
      { label: "Save As...", key: "Ctrl+Shift+S", run: saveAs },
      "-",
      { label: "Print...", run: printDoc, noFocus: true },
      "-",
      { label: "Close Document", run: () => closeDoc() },
      { label: "Quit", run: quit, noFocus: true },
    ],
    Edit: [
      { label: "Undo", key: "Ctrl+Z", run: undo },
      { label: "Redo", key: "Ctrl+Y", run: redo },
      "-",
      { label: "Cut", key: "Ctrl+X", run: doCut },
      { label: "Copy", key: "Ctrl+C", run: doCopy },
      { label: "Paste", key: "Ctrl+V", run: doPaste },
      { label: "Delete", key: "Del", run: doDelete },
      "-",
      { label: "Select All", key: "Ctrl+A", run: doSelectAll },
    ],
    View: [
      { label: "Word Wrap", checked: wrap, run: () => setWrap((v) => !v) },
      {
        label: "Line Numbers",
        checked: lineNumbers,
        run: () => setLineNumbers((v) => !v),
      },
      {
        label: "Status Bar",
        checked: statusBar,
        run: () => setStatusBar((v) => !v),
      },
      "-",
      { label: "Zoom In", key: "Ctrl +", run: () => zoom(1) },
      { label: "Zoom Out", key: "Ctrl -", run: () => zoom(-1) },
      { label: "Normal Size", key: "Ctrl+0", run: zoomReset },
    ],
    Search: [
      { label: "Find...", key: "Ctrl+F", run: openFind, noFocus: true },
      {
        label: "Find Next",
        key: "F3",
        run: () => findNext(1),
        noFocus: true,
      },
      {
        label: "Find Previous",
        key: "Shift+F3",
        run: () => findNext(-1),
        noFocus: true,
      },
      { label: "Replace...", key: "Ctrl+H", run: openFind, noFocus: true },
      "-",
      { label: "Go to Line...", key: "Ctrl+G", run: openGoto, noFocus: true },
    ],
    Tools: [
      {
        label: "Word Count",
        run: () => setDialog("wordcount"),
        noFocus: true,
      },
      { label: "Insert Date and Time", run: insertDateTime },
      "-",
      {
        label: "UPPERCASE",
        run: () => transform((t) => t.toUpperCase(), "UPPERCASE"),
      },
      {
        label: "lowercase",
        run: () => transform((t) => t.toLowerCase(), "lowercase"),
      },
      { label: "Title Case", run: () => transform(toTitleCase, "Title Case") },
      "-",
      {
        label: "Sort Lines A-Z",
        run: () => transform(sortLines(false), "Urut A-Z"),
      },
      {
        label: "Sort Lines Z-A",
        run: () => transform(sortLines(true), "Urut Z-A"),
      },
      {
        label: "Remove Duplicate Lines",
        run: () => transform(dedupe, "Baris ganda dihapus"),
      },
      {
        label: "Trim Trailing Spaces",
        run: () => transform(trimTrailing, "Spasi akhir dihapus"),
      },
    ],
    Documents: [
      { label: "New Document", key: "Alt+N", run: newDoc },
      { label: "Open README.md", run: openReadme },
      "-",
      ...docs.map((d) => ({
        label: `${d.name}${d.content !== d.saved ? " *" : ""}`,
        checked: d.id === active.id,
        run: () => switchDoc(d.id),
      })),
      "-",
      {
        label: "Previous Document",
        run: () => cycleDoc(-1),
        disabled: docs.length < 2,
      },
      {
        label: "Next Document",
        run: () => cycleDoc(1),
        disabled: docs.length < 2,
      },
    ],
    Help: [
      { label: "README / Panduan", run: openReadme },
      {
        label: "Keyboard Shortcuts",
        run: () => setDialog("shortcuts"),
        noFocus: true,
      },
      "-",
      {
        label: "About Notepad",
        run: () => setDialog("about"),
        noFocus: true,
      },
    ],
  };

  /* ---------- close menu on outside click ---------- */
  useEffect(() => {
    if (!openMenu) return;
    const onDown = (e) => {
      if (menuBarRef.current && !menuBarRef.current.contains(e.target))
        setOpenMenu(null);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [openMenu]);

  /* ---------- keyboard shortcuts ---------- */
  const onRootKeyDown = (e) => {
    const k = e.key.toLowerCase();
    const inEditor = e.target === taRef.current;
    if (e.ctrlKey || e.metaKey) {
      if (k === "s") {
        e.preventDefault();
        e.shiftKey ? saveAs() : save();
      } else if (k === "o") {
        e.preventDefault();
        fileInputRef.current?.click();
      } else if (k === "f" || k === "h") {
        e.preventDefault();
        openFind();
      } else if (k === "g") {
        e.preventDefault();
        openGoto();
      } else if (k === "z" && inEditor) {
        e.preventDefault();
        e.shiftKey ? redo() : undo();
      } else if (k === "y" && inEditor) {
        e.preventDefault();
        redo();
      } else if (k === "=" || k === "+") {
        e.preventDefault();
        zoom(1);
      } else if (k === "-") {
        e.preventDefault();
        zoom(-1);
      } else if (k === "0") {
        e.preventDefault();
        zoomReset();
      }
    } else if (e.altKey && k === "n") {
      e.preventDefault();
      newDoc();
    } else if (k === "f3") {
      e.preventDefault();
      findNext(e.shiftKey ? -1 : 1);
    } else if (k === "escape") {
      if (dialog) setDialog(null);
      else if (openMenu) setOpenMenu(null);
      else if (findOpen || gotoOpen) {
        setFindOpen(false);
        setGotoOpen(false);
        focusEditor();
      }
    }
  };

  const onEditorKeyDown = (e) => {
    if (e.key === "Tab" && !e.ctrlKey && !e.altKey && !e.metaKey) {
      e.preventDefault();
      replaceSelection("\t");
    }
  };

  /* ---------- render ---------- */
  const showGutter = lineNumbers && !wrap;
  const gutterWidth = `${Math.max(3, String(stats.lines).length + 1)}ch`;
  const gutterText = useMemo(
    () => Array.from({ length: stats.lines }, (_, i) => i + 1).join("\n"),
    [stats.lines],
  );
  const displayName = `${modified ? "*" : ""}${active.name}`;

  const btn =
    "rounded border border-[#4a4a4a] bg-[#3a3a3a] px-2 py-[2px] text-[10px] text-[#ddd] hover:bg-[#4a4a4a] sm:text-[11px]";
  const input =
    "min-w-0 rounded border border-[#4a4a4a] bg-[#1e1e1e] px-1.5 py-[2px] text-[11px] text-[#ddd] outline-none focus:border-[#3daee9]";

  return (
    <WindowFrame
      id="notepad"
      title={`${displayName} - Notepad`}
      manager={manager}
      /* tetap dikirim jika WindowFrame membaca props ukuran */
      width={initialSize.width}
      height={initialSize.height}
      defaultWidth={initialSize.width}
      defaultHeight={initialSize.height}
      defaultSize={initialSize}
      titleBarClassName="flex h-[28px] shrink-0 touch-none select-none items-center justify-between rounded-t border-b border-[#222] bg-[#2d2d2d] px-2 sm:h-[32px]"
      buttonClassName="flex h-5 items-center justify-center rounded text-gray-300 transition-colors hover:bg-gray-600 sm:h-6"
      closeButtonClassName="hover:bg-[#cc3333] hover:text-white"
      titleContent={
        <div className="flex min-w-0 items-center space-x-2 overflow-hidden pr-2">
          <svg
            viewBox="0 0 24 24"
            width="12"
            height="12"
            fill="#a0a0a0"
            className="shrink-0"
            aria-hidden="true"
          >
            <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm-2 16c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm1-4h-2V7h2v7z" />
          </svg>
          <span className="truncate whitespace-nowrap text-[10px] text-white sm:text-[12px]">
            {displayName} - Notepad
          </span>
        </div>
      }
    >
      <div
        className="relative flex h-full min-h-0 flex-col bg-[#1e1e1e] text-[#d4d4d4]"
        onKeyDown={onRootKeyDown}
      >
        {/* penanda untuk mencari elemen jendela (useFrameSize) */}
        <div ref={markerRef} className="hidden" aria-hidden="true" />

        {/* hidden file input for File > Open */}
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".txt,.md,.json,.js,.jsx,.ts,.tsx,.css,.html,.csv,.log,.py,.sh,text/*"
          className="hidden"
          onChange={onFilesChosen}
        />

        {/* ---------- menu bar ---------- */}
        <div
          ref={menuBarRef}
          className="relative z-30 flex shrink-0 flex-wrap items-center gap-0.5 border-b border-[#2b2b2b] bg-[#383838] px-1 py-[2px]"
        >
          {Object.entries(menus).map(([name, items]) => (
            <div key={name} className="relative">
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  setOpenMenu((cur) => (cur === name ? null : name));
                }}
                onMouseEnter={() => openMenu && setOpenMenu(name)}
                className={`whitespace-nowrap rounded px-1.5 py-[1px] text-[10px] text-[#cccccc] sm:text-[11px] ${
                  openMenu === name
                    ? "bg-[#3daee9]/30 text-white"
                    : "hover:bg-black/20"
                }`}
              >
                {name}
              </button>
              {openMenu === name && (
                <div className="absolute left-0 top-full z-50 max-h-[260px] min-w-[210px] overflow-y-auto rounded border border-[#1a1a1a] bg-[#2f2f2f] py-1 shadow-[0_8px_24px_rgba(0,0,0,0.6)]">
                  {items.map((it, i) =>
                    it === "-" ? (
                      <div key={i} className="my-1 border-t border-[#444]" />
                    ) : (
                      <button
                        key={i}
                        type="button"
                        disabled={it.disabled}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => {
                          setOpenMenu(null);
                          it.run();
                          if (!it.noFocus) focusEditor();
                        }}
                        className="flex w-full items-center justify-between gap-6 px-2 py-[3px] text-left text-[11px] text-[#ddd] hover:bg-[#3daee9]/30 disabled:opacity-40 disabled:hover:bg-transparent"
                      >
                        <span className="flex items-center gap-1.5 truncate">
                          <span className="inline-block w-3 text-[#3daee9]">
                            {it.checked ? "✓" : ""}
                          </span>
                          {it.label}
                        </span>
                        {it.key && (
                          <span className="shrink-0 text-[10px] text-[#8a8a8a]">
                            {it.key}
                          </span>
                        )}
                      </button>
                    ),
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* ---------- document tabs ---------- */}
        <div className="flex shrink-0 items-end gap-px overflow-x-auto bg-[#2b2b2b] px-1 pt-1">
          {docs.map((d) => {
            const isActive = d.id === active.id;
            const dirty = d.content !== d.saved;
            return (
              <div
                key={d.id}
                className={`group flex max-w-[170px] shrink-0 items-center gap-1 rounded-t border border-b-0 px-2 py-[2px] text-[10px] sm:text-[11px] ${
                  isActive
                    ? "border-[#444] bg-[#1e1e1e] text-white"
                    : "border-transparent bg-[#333] text-[#aaa] hover:bg-[#3a3a3a]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => switchDoc(d.id)}
                  className="truncate"
                  title={d.name}
                >
                  {dirty ? "● " : ""}
                  {d.name}
                </button>
                <button
                  type="button"
                  aria-label={`Tutup ${d.name}`}
                  onClick={() => closeDoc(d.id)}
                  className="rounded px-[3px] text-[#888] hover:bg-white/10 hover:text-white"
                >
                  ×
                </button>
              </div>
            );
          })}
        </div>

        {/* ---------- find / replace bar ---------- */}
        {findOpen && (
          <div className="flex shrink-0 flex-wrap items-center gap-1.5 border-b border-[#2b2b2b] bg-[#333] px-2 py-1">
            <input
              ref={findInputRef}
              value={findText}
              onChange={(e) => setFindText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  findNext(e.shiftKey ? -1 : 1);
                }
              }}
              placeholder="Cari..."
              aria-label="Teks yang dicari"
              className={`${input} w-[120px]`}
            />
            <input
              value={replaceText}
              onChange={(e) => setReplaceText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  replaceOne();
                }
              }}
              placeholder="Ganti dengan..."
              aria-label="Teks pengganti"
              className={`${input} w-[120px]`}
            />
            <button type="button" className={btn} onClick={() => findNext(-1)}>
              Prev
            </button>
            <button type="button" className={btn} onClick={() => findNext(1)}>
              Next
            </button>
            <button type="button" className={btn} onClick={replaceOne}>
              Replace
            </button>
            <button type="button" className={btn} onClick={replaceAll}>
              Replace All
            </button>
            <label className="flex items-center gap-1 text-[10px] text-[#bbb] sm:text-[11px]">
              <input
                type="checkbox"
                checked={matchCase}
                onChange={(e) => setMatchCase(e.target.checked)}
              />
              Match case
            </label>
            <span className="text-[10px] text-[#8a8a8a]">
              {findText ? `${matchCount} cocok` : ""}
            </span>
            <button
              type="button"
              aria-label="Tutup pencarian"
              className="ml-auto rounded px-1.5 text-[#aaa] hover:bg-white/10 hover:text-white"
              onClick={() => {
                setFindOpen(false);
                focusEditor();
              }}
            >
              ×
            </button>
          </div>
        )}

        {/* ---------- go to line bar ---------- */}
        {gotoOpen && (
          <div className="flex shrink-0 items-center gap-1.5 border-b border-[#2b2b2b] bg-[#333] px-2 py-1">
            <span className="text-[11px] text-[#bbb]">Pergi ke baris</span>
            <input
              ref={gotoInputRef}
              value={gotoValue}
              inputMode="numeric"
              onChange={(e) => setGotoValue(e.target.value.replace(/\D/g, ""))}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  goToLine();
                }
              }}
              aria-label="Nomor baris"
              className={`${input} w-[70px]`}
            />
            <button type="button" className={btn} onClick={goToLine}>
              Go
            </button>
            <span className="text-[10px] text-[#8a8a8a]">
              1 - {stats.lines}
            </span>
            <button
              type="button"
              aria-label="Tutup"
              className="ml-auto rounded px-1.5 text-[#aaa] hover:bg-white/10 hover:text-white"
              onClick={() => {
                setGotoOpen(false);
                focusEditor();
              }}
            >
              ×
            </button>
          </div>
        )}

        {/* ---------- editor ---------- */}
        <div className="flex min-h-0 w-full min-w-0 flex-1 overflow-hidden bg-[#1e1e1e]">
          {showGutter && (
            <div
              ref={gutterRef}
              aria-hidden="true"
              className="shrink-0 select-none overflow-hidden whitespace-pre border-r border-[#2f2f2f] bg-[#1a1a1a] text-right text-[#6e7681]"
              style={{
                width: gutterWidth,
                boxSizing: "content-box",
                padding: "10px 8px 24px 6px",
                fontFamily: "'Courier New', monospace",
                fontSize,
                lineHeight: 1.6,
              }}
            >
              {gutterText}
            </div>
          )}
          <textarea
            key={active.id}
            ref={taRef}
            value={active.content}
            wrap={wrap ? "soft" : "off"}
            spellCheck={false}
            autoFocus
            aria-label={`Editor ${active.name}`}
            onChange={(e) => {
              updateContent(e.target.value);
              updateCursor(e.target);
            }}
            onKeyDown={onEditorKeyDown}
            onSelect={(e) => updateCursor(e.target)}
            onScroll={(e) => {
              if (gutterRef.current)
                gutterRef.current.scrollTop = e.target.scrollTop;
            }}
            className="min-h-0 min-w-0 flex-1 resize-none overflow-auto border-0 bg-[#1e1e1e] p-[10px] text-[#d4d4d4] caret-white outline-none selection:bg-[#264f78]"
            style={{
              fontFamily: "'Courier New', monospace",
              fontSize,
              lineHeight: 1.6,
              tabSize: 4,
              whiteSpace: wrap ? "pre-wrap" : "pre",
              overflowWrap: wrap ? "anywhere" : "normal",
            }}
          />
        </div>

        {/* ---------- status bar ---------- */}
        {statusBar && (
          <div className="flex h-[20px] shrink-0 items-center justify-between gap-3 border-t border-[#2b2b2b] bg-[#2d2d2d] px-2 text-[10px] text-[#aaa]">
            <span className="truncate">
              {status || `Ln ${cursor.line}, Col ${cursor.col}`}
            </span>
            <span className="flex shrink-0 items-center gap-3">
              <span>{stats.chars} karakter</span>
              <span className="hidden sm:inline">
                Wrap: {wrap ? "On" : "Off"}
              </span>
              <span>{Math.round((fontSize / baseFont.current) * 100)}%</span>
              <span>UTF-8</span>
            </span>
          </div>
        )}

        {/* ---------- dialogs ---------- */}
        {dialog && (
          <div
            className="absolute inset-0 z-[60] flex items-center justify-center bg-black/50 p-3"
            onMouseDown={() => setDialog(null)}
          >
            <div
              role="dialog"
              aria-modal="true"
              className="max-h-full w-full max-w-[340px] overflow-y-auto rounded border border-[#444] bg-[#2b2b2b] p-4 text-[12px] text-[#ddd] shadow-2xl"
              onMouseDown={(e) => e.stopPropagation()}
            >
              {dialog === "about" && (
                <>
                  <h2 className="mb-2 text-[14px] font-bold text-white">
                    Notepad - Parrot OS Demo
                  </h2>
                  <p className="mb-2 text-[#bbb]">
                    Editor teks sederhana di dalam desktop portfolio Kholis.
                    Mendukung banyak dokumen, cari dan ganti, undo/redo, zoom,
                    serta berbagai alat teks.
                  </p>
                  <p className="text-[#8a8a8a]">
                    Menyimpan berarti mengunduh berkas ke komputermu.
                  </p>
                </>
              )}
              {dialog === "shortcuts" && (
                <>
                  <h2 className="mb-2 text-[14px] font-bold text-white">
                    Keyboard Shortcuts
                  </h2>
                  <table className="w-full text-[11px]">
                    <tbody>
                      {SHORTCUTS.map(([k, d]) => (
                        <tr key={k} className="border-t border-[#3a3a3a]">
                          <td className="whitespace-nowrap py-[3px] pr-3 text-[#3daee9]">
                            {k}
                          </td>
                          <td className="py-[3px] text-[#ccc]">{d}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </>
              )}
              {dialog === "wordcount" && (
                <>
                  <h2 className="mb-2 text-[14px] font-bold text-white">
                    Word Count - {active.name}
                  </h2>
                  <table className="w-full text-[12px]">
                    <tbody>
                      {[
                        ["Baris", stats.lines],
                        ["Kata", stats.words],
                        ["Karakter (dengan spasi)", stats.chars],
                        ["Karakter (tanpa spasi)", stats.charsNoSpace],
                      ].map(([l, v]) => (
                        <tr key={l} className="border-t border-[#3a3a3a]">
                          <td className="py-[3px] text-[#bbb]">{l}</td>
                          <td className="py-[3px] text-right text-white">
                            {v}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </>
              )}
              <div className="mt-3 text-right">
                <button
                  type="button"
                  className={btn}
                  autoFocus
                  onClick={() => {
                    setDialog(null);
                    focusEditor();
                  }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </WindowFrame>
  );
}
