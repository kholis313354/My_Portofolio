import React, { useState, useEffect, useRef } from "react";
import WindowFrame from "./WindowFrame";

const API = "";
const C = {
  green: "#00ff41",
  green2: "#00c853",
  yellow: "#febc2e",
  gray: "#888",
  red: "#ff5555",
  cyan: "#00d7d7",
};
const LINE = "━".repeat(48);

const BANNER = [
  " ██████╗ ███████╗██╗███╗  ██╗████████╗",
  "██╔═══██╗██╔════╝██║████╗ ██║╚══██╔══╝",
  "██║   ██║███████╗██║██╔██╗██║   ██║   ",
  "██║   ██║╚════██║██║██║╚████║   ██║   ",
  "╚██████╔╝███████║██║██║ ╚███║   ██║   ",
  " ╚═════╝ ╚══════╝╚═╝╚═╝  ╚══╝   ╚═╝   ",
];

const DESC = (dailyLimit) => `┌─[kholis@parrot]─[~]
└──╼ $ mr.key --osint --mode=name-recon

[ OSINT NAME RECON v4.0 ]
${LINE}
  [◈] OSINT: search web publik
  [◈] Platform: Instagram, X, Facebook, LinkedIn, GitHub, dll.
[!] Limit: ${dailyLimit}x scans days
${LINE}
[>] Enter the target's full name:`;

// Setiap baris = daftar segmen [teks, warna]
const buildLines = (d) => {
  const out = [];
  const add = (...segs) => out.push(segs);
  const hasWebResults = Array.isArray(d.web_results);
  const webResults = hasWebResults ? d.web_results : [];
  add([LINE, C.green]);
  add(["  [TARGET] ", C.green], [d.full_name, C.yellow]);
  add(
    ["  [LIMIT]  ", C.green],
    [`Remaining scans for today: ${d.remaining_today}/${d.limit}`, C.gray],
  );
  add([LINE, C.green]);
  add([""]);
  add(["┌─ USERNAME VARIANTS", C.green]);
  Object.entries(d.username_variants).forEach(([k, v]) =>
    add(["│  ├── ", C.green2], [`${k.padEnd(11)}: `, C.gray], [v, C.green]),
  );
  add(["└──", C.gray]);
  add([""]);
  add(["┌─ PLATFORM", C.green]);
  d.platforms.forEach((p) => {
    add(
      ["│  ├── ", C.green2],
      [`${p.icon} ${p.platform.padEnd(11)}`, C.cyan],
      [
        p.verified ? "[? MIGHT BE A GOOD FIT] " : "[guess] ",
        p.verified ? C.green : C.gray,
      ],
      [p.foundUrl || p.url, p.verified ? C.green : C.gray],
    );
  });
  add(["└──", C.gray]);
  add([""]);
  add(["┌─ WEB RECON", C.green], [` (${webResults.length} results)`, C.gray]);
  if (!hasWebResults) {
    add([
      "│  [!] Backend hasn't sent web_results; restart server.js.",
      C.yellow,
    ]);
  } else if (!d.brave_active) {
    add([
      "│  [!] Brave is not yet active. Check the BRAVE_API_KEY in the .env file.",
      C.yellow,
    ]);
  }
  webResults.forEach((g) => {
    add(["│  ├── ", C.green2], [g.title.slice(0, 70), C.yellow]);
    add(["│      link: ", C.gray], [g.link, C.green]);
    add(["│      info: ", C.gray], [g.snippet.slice(0, 120), C.gray]);
  });
  add(["└──", C.gray]);
  add([LINE, C.green]);
  add(["  [✓] SCAN COMPLETE", C.green]);
  add([
    "  [!] Having the same name does not necessarily mean it is the same person..",
    C.yellow,
  ]);
  return out;
};

export default function OsintTerminal({ manager }) {
  const bodyRef = useRef(null);
  const [status, setStatus] = useState("intro"); // intro | input | scanning | typing | done | error
  const [intro, setIntro] = useState("");
  const [name, setName] = useState("");
  const [lines, setLines] = useState([]);
  const [shown, setShown] = useState(0);
  const [error, setError] = useState("");
  const [rate, setRate] = useState(null);

  const scroll = () => {
    if (bodyRef.current)
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  };
  const loadRate = () =>
    fetch(`${API}/api/osint/rate-check`)
      .then((r) => r.json())
      .then(setRate)
      .catch(() => {});
  const locked = rate?.remaining === 0;

  useEffect(() => {
    loadRate();
  }, []);

  useEffect(() => {
    if (status !== "intro") return;
    const introText = DESC(rate?.limit ?? 3);
    let i = 0;
    const t = setInterval(() => {
      setIntro(introText.slice(0, ++i));
      scroll();
      if (i >= introText.length) {
        clearInterval(t);
        setStatus("input");
      }
    }, 10);
    return () => clearInterval(t);
  }, [rate?.limit, status]);

  useEffect(() => {
    if (status !== "typing") return;
    const t = setInterval(() => setShown((n) => n + 1), 45);
    return () => clearInterval(t);
  }, [status]);

  useEffect(() => {
    scroll();
    if (status === "typing" && shown >= lines.length) setStatus("done");
  }, [shown, status, lines]);

  const scan = async () => {
    if (status !== "input" || locked || name.trim().length < 2) return;
    setStatus("scanning");
    try {
      const res = await fetch(`${API}/api/osint/scan`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ full_name: name.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      setLines(buildLines(data));
      setShown(0);
      setStatus("typing");
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
    loadRate();
  };

  const reset = () => {
    setName("");
    setLines([]);
    setShown(0);
    setError("");
    setStatus("input");
  };

  const button = {
    color: C.green,
    border: `1px solid ${C.green2}`,
    borderRadius: 4,
    padding: "2px 12px",
  };

  return (
    <WindowFrame
      id="osint"
      title="OSINT"
      manager={manager}
      titleContent={
        <div
          className="flex min-w-0 items-center gap-2"
          style={{ fontFamily: "monospace", fontSize: 12 }}
        >
          <span className="truncate" style={{ color: C.green }}>
            kholis@parrot: ~ — name-recon
          </span>
          {rate && (
            <span className="shrink-0" style={{ color: C.gray, fontSize: 10 }}>
              {rate.remaining}/{rate.limit} left
            </span>
          )}
        </div>
      }
      titleBarClassName="h-[38px] select-none flex shrink-0 items-center justify-between rounded-t pl-[14px]"
      titleBarStyle={{ background: "#111", borderBottom: "1px solid #1f2a1f" }}
      controlsClassName="flex h-full shrink-0"
      buttonClassName="flex h-full items-center justify-center text-gray-400 transition-colors hover:bg-white/5"
      closeButtonClassName="rounded-tr hover:bg-[#e81123] hover:text-white"
      buttonWidth={40}
      frameClassName="rounded border"
      frameStyle={{ background: "#050805", borderColor: "#1f2a1f" }}
    >
      <div
        ref={bodyRef}
        className="h-full min-h-0 overflow-auto"
        style={{
          background: "#050805",
          fontFamily: "'Hack', 'JetBrains Mono', monospace",
          fontSize: 12.5,
          lineHeight: 1.5,
          padding: "14px 16px 24px",
        }}
      >
        <div
          className="mb-3 overflow-x-auto whitespace-pre leading-tight"
          style={{ color: C.green, fontSize: 11.5 }}
        >
          {BANNER.join("\n")}
        </div>
        <div className="whitespace-pre-wrap" style={{ color: C.green }}>
          {intro}
        </div>

        {status !== "intro" && (
          <div className="mt-1 flex items-center gap-2">
            <span style={{ color: C.red, whiteSpace: "nowrap" }}>
              └──╼ <b style={{ color: C.yellow }}>$</b>
            </span>
            <input
              autoFocus
              value={name}
              maxLength={80}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && scan()}
              placeholder="Example: Kholis Ganteng"
              disabled={status !== "input" || locked}
              className="min-w-0 flex-1 bg-transparent outline-none"
              style={{ color: C.green, maxWidth: 260 }}
            />
            {status === "input" && (
              <button onClick={scan} disabled={locked} style={button}>
                {locked ? "Limit reached" : "Scan"}
              </button>
            )}
          </div>
        )}

        {status === "scanning" && (
          <div className="mt-3 animate-pulse" style={{ color: C.cyan }}>
            [ Searching, please wait... ]
          </div>
        )}

        <div className="mt-3 whitespace-pre-wrap break-all">
          {lines.slice(0, shown).map((segs, i) => (
            <div key={i} style={{ minHeight: "1.5em" }}>
              {segs.map(([text, color], j) =>
                String(text).startsWith("http") ? (
                  <a
                    key={j}
                    href={text}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color, textDecoration: "underline" }}
                  >
                    {text}
                  </a>
                ) : (
                  <span key={j} style={{ color }}>
                    {text}
                  </span>
                ),
              )}
            </div>
          ))}
        </div>

        {status === "error" && (
          <div className="mb-3" style={{ color: C.red }}>
            [SCAN_FAILED] {error}
          </div>
        )}

        {(status === "done" || status === "error") && (
          <div className="mt-3 flex gap-3">
            <button onClick={reset} style={button}>
              Scan again
            </button>
            <button
              onClick={() => manager.closeWindow("osint")}
              style={{ ...button, color: C.red, borderColor: C.red }}
            >
              Close
            </button>
          </div>
        )}
      </div>
    </WindowFrame>
  );
}
