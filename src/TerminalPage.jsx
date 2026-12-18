import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import WindowFrame from "./WindowFrame";

const HOST = "parrot";
const C = {
  text: "#d3d7cf",
  green: "#19e319",
  cyan: "#2fd6e8",
  red: "#ef2929",
  yellow: "#fce94f",
  blue: "#729fcf",
  dim: "#888a85",
};

// Spesifikasi sesuai screenshot neofetch
const SPECS = [
  ["OS", "Parrot Security 6.3 (lorikeet) aarch64"],
  ["Host", "Raspberry Pi Compute Module 5 Rev 1.0"],
  ["Kernel", "6.12.16-v8-16k+"],
  ["Uptime", "14 mins"],
  ["Packages", "1847 (dpkg)"],
  ["Shell", "bash 5.2.15"],
  ["Resolution", "1280x720"],
  ["DE", "MATE 1.26.0"],
  ["WM", "Metacity (Marco)"],
  ["Theme", "ARK-Dark [GTK2/3]"],
  ["Icons", "ara [GTK2/3]"],
  ["Terminal", "mate-terminal"],
  ["Terminal Font", "Monospace 13"],
  ["CPU", "(4) @ 2.400GHz"],
  ["Memory", "705MiB / 4044MiB"],
];

const PALETTE = [
  [
    "#2e3436",
    "#cc0000",
    "#4e9a06",
    "#c4a000",
    "#3465a4",
    "#75507b",
    "#06989a",
    "#d3d7cf",
  ],
  [
    "#555753",
    "#ef2929",
    "#8ae234",
    "#fce94f",
    "#729fcf",
    "#ad7fa8",
    "#34e2e2",
    "#eeeeec",
  ],
];

const BIRD = [
  "  `:oho/-`",
  "`mMMMMMMMMMMMNmmdhy-",
  " dMMMMMMMMMMMMMMMMMMs`",
  " +MMsohNMMMMMMMMMMMMMm/",
  " .My   .+dMMMMMMMMMMMMMh.",
  "  +       :NMMMMMMMMMMMMNo",
  "           `yMMMMMMMMMMMMMm:",
  "             /NMMMMMMMMMMMMMy`",
  "              .hMMMMMMMMMMMMMN+",
  "                  ``-NMMMMMMMMMd-",
  "                     /MMMMMMMMMMMs`",
  "                      mMMMMMMMsyNMN/",
  "                      +MMMMMMMo  :sNh.",
  "                      `NMMMMMMm     -o/",
  "                       oMMMMMMM.",
  "                       `NMMMMMM+",
  "                        +MMd/NMh",
  "                         mMm -mN`",
  "                         /MM  `h:",
  "                          dM`   .",
  "                          :M-",
  "                           d:",
  "                           -+",
  "                            -",
].join("\n");

// Filesystem virtual: null = folder, string = file
const INITIAL_FS = {
  "/": null,
  "/home": null,
  "/home/pi": null,
  "/home/pi/Desktop": null,
  "/home/pi/Documents": null,
  "/home/pi/Downloads": null,
  "/home/pi/README.license":
    "Parrot Security OS. Simulasi terminal di browser.",
  "/root": null,
  "/root/flag.txt": "FLAG{kamu_sudah_jadi_root}",
  "/etc": null,
  "/etc/hostname": HOST,
  "/etc/os-release":
    'PRETTY_NAME="Parrot Security 6.3 (lorikeet)"\nNAME="Parrot Security"\nVERSION_CODENAME=lorikeet\nID=parrot\nID_LIKE=debian',
};

const COMMANDS = [
  "help",
  "neofetch",
  "whoami",
  "id",
  "hostname",
  "uname",
  "pwd",
  "ls",
  "cd",
  "cat",
  "mkdir",
  "touch",
  "rm",
  "echo",
  "date",
  "uptime",
  "free",
  "lscpu",
  "ip",
  "ifconfig",
  "ping",
  "history",
  "clear",
  "sudo",
  "su",
  "exit",
  "startx",
];

const HELP = `Perintah yang tersedia:
  neofetch           info sistem
  whoami, id         user yang sedang aktif
  hostname, uname -a info host dan kernel
  pwd, ls [-la], cd  navigasi folder
  cat, echo          baca / tulis file (echo teks > file)
  mkdir, touch, rm   kelola file (rm -r untuk folder)
  date, uptime       waktu sistem
  free -h, lscpu     memori dan CPU
  ip a, ping         jaringan (simulasi)
  sudo su, su        masuk root (password: toor)
  exit               keluar dari root
  history, clear     riwayat / bersihkan layar
  startx             masuk ke mainframe
Tombol: Tab (autocomplete), ↑/↓ (riwayat), Ctrl+L, Ctrl+C`;

function Prompt({ user, cwd }) {
  const home = user === "root" ? "/root" : "/home/pi";
  const path =
    cwd === home
      ? "~"
      : cwd.startsWith(home + "/")
        ? "~" + cwd.slice(home.length)
        : cwd;
  const root = user === "root";
  return (
    <>
      <span style={{ color: C.red }}>┌─[</span>
      <span style={{ color: root ? C.red : C.yellow }}>{user}</span>
      <span style={{ color: C.yellow }}>@</span>
      <span style={{ color: C.cyan }}>{HOST}</span>
      <span style={{ color: C.red }}>]─[</span>
      <span style={{ color: C.green }}>{path}</span>
      <span style={{ color: C.red }}>]{"\n"}└──╼ </span>
      <span style={{ color: C.yellow }}>{root ? "#" : "$"}</span>{" "}
    </>
  );
}

function Neofetch({ user }) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "8px 32px",
        margin: "4px 0 12px",
      }}
    >
      <pre style={{ color: C.cyan, margin: 0, font: "inherit" }}>{BIRD}</pre>
      <div style={{ minWidth: 0 }}>
        <div style={{ color: C.cyan }}>
          {user}@{HOST}
        </div>
        <div>---------</div>
        {SPECS.map(([k, v]) => (
          <div key={k}>
            <span style={{ color: C.cyan }}>{k}</span>:{" "}
            <span style={{ color: C.green }}>{v}</span>
          </div>
        ))}
        <div style={{ marginTop: 12 }}>
          {PALETTE.map((row, i) => (
            <div key={i} style={{ display: "flex" }}>
              {row.map((c) => (
                <span
                  key={c}
                  style={{ background: c, width: 22, height: 16 }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function TerminalPage({
  onAccessGranted,
  restoreCount,
  manager,
}) {
  const [lines, setLines] = useState(() => [
    <>
      <Prompt user="pi" cwd="/home/pi" />
      neofetch
    </>,
    <Neofetch user="pi" />,
    <span style={{ color: C.dim }}>type "help"</span>,
  ]);
  const [input, setInput] = useState("");
  const [user, setUser] = useState("pi");
  const [cwd, setCwd] = useState("/home/pi");
  const [askPass, setAskPass] = useState(null); // { type: 'su' | 'sudo', cmd }
  const [busy, setBusy] = useState(false);

  const fs = useRef({ ...INITIAL_FS });
  const history = useRef([]);
  const histPos = useRef(0);
  const sudoOk = useRef(false);
  const beforeRoot = useRef("/home/pi");
  const outputRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const el = outputRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines, askPass]);

  useEffect(() => {
    if (!busy) inputRef.current?.focus({ preventScroll: true });
  }, [restoreCount, busy]);

  const print = (node, color) =>
    setLines((p) => [
      ...p,
      color ? <span style={{ color }}>{node}</span> : node,
    ]);
  const error = (msg) => print(msg, C.red);

  const homeOf = (u) => (u === "root" ? "/root" : "/home/pi");

  const resolve = (path, as) => {
    if (!path) return cwd;
    let full = path.replace(/^~(?=\/|$)/, homeOf(as));
    if (!full.startsWith("/")) full = `${cwd}/${full}`;
    const parts = [];
    full.split("/").forEach((s) => {
      if (s === "..") parts.pop();
      else if (s && s !== ".") parts.push(s);
    });
    return "/" + parts.join("/");
  };

  const exists = (p) => Object.prototype.hasOwnProperty.call(fs.current, p);
  const isDir = (p) => exists(p) && fs.current[p] === null;
  const parentOf = (p) => p.slice(0, p.lastIndexOf("/")) || "/";
  const childrenOf = (dir) =>
    Object.keys(fs.current)
      .filter((p) => p !== "/" && parentOf(p) === dir)
      .map((p) => p.slice(p.lastIndexOf("/") + 1))
      .sort();
  const canRead = (p, as) =>
    as === "root" || !(p === "/root" || p.startsWith("/root/"));
  const canWrite = (p, as) => as === "root" || p.startsWith("/home/pi/");

  const write = (name, content, as, append) => {
    const p = resolve(name, as);
    if (!canWrite(p, as)) return error(`bash: ${name}: Permission denied`);
    if (!isDir(parentOf(p)))
      return error(`bash: ${name}: No such file or directory`);
    if (isDir(p)) return error(`bash: ${name}: Is a directory`);
    fs.current[p] =
      append && fs.current[p] ? `${fs.current[p]}\n${content}` : content;
  };

  const startx = async () => {
    setBusy(true);
    print("Memulai sesi grafis...", C.green);
    try {
      const { data } = await axios.post("/api/breach");
      if (data?.success) {
        print(
          `IP      : ${data.data.ip}\nCity    : ${data.data.city}\nCountry : ${data.data.country}`,
          C.cyan,
        );
      }
    } catch {
      print("Pelacakan tidak tersedia.", C.yellow);
    }
    setTimeout(() => onAccessGranted(), 1500);
  };

  const becomeRoot = () => {
    if (user !== "root") beforeRoot.current = cwd;
    setUser("root");
  };

  const run = (raw, as = user) => {
    const [cmd, ...args] = raw.trim().split(/\s+/);
    const flags = args.filter((a) => a.startsWith("-")).join("");
    const names = args.filter((a) => !a.startsWith("-"));

    switch (cmd) {
      case "help":
        return print(HELP);
      case "neofetch":
        return print(<Neofetch user={as} />);
      case "whoami":
        return print(as);
      case "id":
        return print(
          as === "root"
            ? "uid=0(root) gid=0(root) groups=0(root)"
            : "uid=1000(pi) gid=1000(pi) groups=1000(pi),27(sudo)",
        );
      case "hostname":
        return print(HOST);
      case "uname":
        return print(
          flags.includes("a")
            ? `Linux ${HOST} 6.12.16-v8-16k+ aarch64 GNU/Linux`
            : flags.includes("r")
              ? "6.12.16-v8-16k+"
              : "Linux",
        );
      case "pwd":
        return print(cwd);
      case "date":
        return print(new Date().toString());
      case "uptime":
        return print("up 14 minutes, 1 user");
      case "free":
        return print("        total     used\nMem:  4044MiB   705MiB");
      case "lscpu":
        return print(
          "Architecture: aarch64\nCPU(s):       4\nCPU max MHz:  2400",
        );
      case "ip":
      case "ifconfig":
        return print("lo:    inet 127.0.0.1/8\nwlan0: inet 192.168.1.14/24");
      case "ping":
        if (!names[0])
          return error("ping: usage error: Destination address required");
        return print(
          `PING ${names[0]} (simulasi)\n64 bytes: icmp_seq=1 time=12.4 ms\n64 bytes: icmp_seq=2 time=11.9 ms\n2 packets transmitted, 2 received, 0% packet loss`,
        );
      case "history":
        return print(
          history.current
            .map((h, i) => `${String(i + 1).padStart(4)}  ${h}`)
            .join("\n"),
        );
      case "clear":
        return setLines([]);
      case "startx":
        return startx();

      case "cd": {
        const p = resolve(args[0] || "~", as);
        if (!exists(p))
          return error(`bash: cd: ${args[0]}: No such file or directory`);
        if (!isDir(p)) return error(`bash: cd: ${args[0]}: Not a directory`);
        if (!canRead(p, as))
          return error(`bash: cd: ${args[0]}: Permission denied`);
        return setCwd(p);
      }
      case "ls": {
        const p = resolve(names[0], as);
        if (!exists(p))
          return error(
            `ls: cannot access '${names[0]}': No such file or directory`,
          );
        if (!canRead(p, as))
          return error(
            `ls: cannot open directory '${names[0] || p}': Permission denied`,
          );
        if (!isDir(p)) return print(names[0]);
        const items = childrenOf(p).filter(
          (n) => flags.includes("a") || !n.startsWith("."),
        );
        return print(
          items.map((n) => {
            const full = `${p === "/" ? "" : p}/${n}`;
            const dir = isDir(full);
            const info = flags.includes("l")
              ? `${dir ? "drwxr-xr-x" : "-rw-r--r--"}  `
              : "";
            return (
              <span key={n} style={{ color: dir ? C.blue : C.text }}>
                {info}
                {n}
                {flags.includes("l") ? "\n" : "  "}
              </span>
            );
          }),
        );
      }
      case "cat": {
        if (!names.length) return error("cat: missing file operand");
        return names.forEach((n) => {
          const p = resolve(n, as);
          if (!canRead(p, as)) error(`cat: ${n}: Permission denied`);
          else if (!exists(p)) error(`cat: ${n}: No such file or directory`);
          else if (isDir(p)) error(`cat: ${n}: Is a directory`);
          else print(fs.current[p]);
        });
      }
      case "echo": {
        const m = args.join(" ").match(/^(.*?)\s*(>>?)\s*(\S+)$/);
        const clean = (s) => s.replace(/^(["'])(.*)\1$/, "$2");
        return m
          ? write(m[3], clean(m[1]), as, m[2] === ">>")
          : print(clean(args.join(" ")));
      }
      case "mkdir":
      case "touch":
        if (!names.length) return error(`${cmd}: missing operand`);
        return names.forEach((n) => {
          const p = resolve(n, as);
          if (!canWrite(p, as))
            error(`${cmd}: cannot create '${n}': Permission denied`);
          else if (!isDir(parentOf(p)))
            error(`${cmd}: cannot create '${n}': No such file or directory`);
          else if (!exists(p)) fs.current[p] = cmd === "mkdir" ? null : "";
          else if (cmd === "mkdir")
            error(`mkdir: cannot create '${n}': File exists`);
        });
      case "rm":
        if (!names.length) return error("rm: missing operand");
        return names.forEach((n) => {
          const p = resolve(n, as);
          if (p === "/")
            error("rm: it is dangerous to operate recursively on '/'");
          else if (!canWrite(p, as))
            error(`rm: cannot remove '${n}': Permission denied`);
          else if (!exists(p))
            error(`rm: cannot remove '${n}': No such file or directory`);
          else if (isDir(p) && !flags.includes("r"))
            error(`rm: cannot remove '${n}': Is a directory`);
          else
            Object.keys(fs.current)
              .filter((k) => k === p || k.startsWith(p + "/"))
              .forEach((k) => delete fs.current[k]);
        });

      case "su":
        if (as === "root") return becomeRoot();
        return setAskPass({ type: "su" });
      case "sudo": {
        const rest = args.join(" ");
        if (!rest) return print("usage: sudo <command>");
        if (as !== "root" && !sudoOk.current)
          return setAskPass({ type: "sudo", cmd: rest });
        if (["su", "su -", "-i", "-s"].includes(rest)) return becomeRoot();
        return run(rest, "root");
      }
      case "exit":
        if (user !== "root")
          return print("logout (tidak bisa menutup sesi utama)", C.dim);
        setUser("pi");
        setCwd(beforeRoot.current);
        return print("exit");
      default:
        return error(`bash: ${cmd}: command not found`);
    }
  };

  const submit = () => {
    const value = input;
    setInput("");
    histPos.current = 0;

    if (askPass) {
      print(askPass.type === "sudo" ? "[sudo] password for pi:" : "Password:");
      setAskPass(null);
      if (value !== "toor") {
        return error(
          askPass.type === "sudo"
            ? "Sorry, try again."
            : "su: Authentication failure",
        );
      }
      if (askPass.type === "su") return becomeRoot();
      sudoOk.current = true;
      return run(`sudo ${askPass.cmd}`);
    }

    print(
      <>
        <Prompt user={user} cwd={cwd} />
        {value}
      </>,
    );
    if (!value.trim()) return;
    history.current.push(value.trim());
    run(value);
  };

  const autocomplete = () => {
    const parts = input.split(" ");
    const last = parts.pop();
    let pool = COMMANDS;
    let prefix = "";
    if (parts.length) {
      prefix = last.slice(0, last.lastIndexOf("/") + 1);
      const dir = resolve(prefix || ".", user);
      pool = canRead(dir, user)
        ? childrenOf(dir).map(
            (n) =>
              prefix + n + (isDir(`${dir === "/" ? "" : dir}/${n}`) ? "/" : ""),
          )
        : [];
    }
    const hits = pool.filter((x) => x.startsWith(last));
    if (hits.length === 1) setInput([...parts, hits[0]].join(" "));
    else if (hits.length > 1) print(hits.join("  "), C.dim);
  };

  const onKeyDown = (e) => {
    const key = e.key.toLowerCase();
    if (key === "enter") {
      e.preventDefault();
      submit();
    } else if (key === "tab") {
      e.preventDefault();
      if (!askPass) autocomplete();
    } else if (key === "arrowup" || key === "arrowdown") {
      e.preventDefault();
      if (askPass) return;
      const max = history.current.length;
      histPos.current = Math.min(
        max,
        Math.max(0, histPos.current + (key === "arrowup" ? 1 : -1)),
      );
      setInput(histPos.current ? history.current[max - histPos.current] : "");
    } else if (e.ctrlKey && key === "l") {
      e.preventDefault();
      setLines([]);
    } else if (e.ctrlKey && key === "c" && !window.getSelection().toString()) {
      e.preventDefault();
      print(
        <>
          {!askPass && <Prompt user={user} cwd={cwd} />}
          {askPass ? "" : input}^C
        </>,
      );
      setAskPass(null);
      setInput("");
    }
  };

  const focusInput = () => {
    if (!window.getSelection().toString())
      inputRef.current?.focus({ preventScroll: true });
  };

  return (
    <WindowFrame
      id="terminal"
      title="Parrot Terminal"
      manager={manager}
      frameClassName="rounded-[8px]"
      frameStyle={{
        borderRadius: 8,
        boxShadow: "0 20px 60px rgba(0,0,0,0.8), 0 0 0 1px #333",
        background: "#0b0f14",
        cursor: "text",
      }}
      titleBarClassName="flex h-[38px] shrink-0 items-center justify-between border-b border-[#1d2127] bg-[#2b2e34] pl-[16px]"
      controlsClassName="flex h-full shrink-0"
      buttonClassName="flex h-full items-center justify-center text-gray-400 transition-colors hover:bg-white/10"
      closeButtonClassName="rounded-tr hover:bg-[#e81123] hover:text-white"
      buttonWidth={45}
      titleContent={
        <span className="truncate" style={{ color: "#c8ccd2", fontSize: 13 }}>
          Parrot Terminal
        </span>
      }
    >
      <div className="flex h-full min-h-0 flex-col" onClick={focusInput}>
        <div
          className="flex shrink-0 gap-4 overflow-x-auto px-3 py-1"
          style={{
            background: "#2b2e34",
            color: "#c8ccd2",
            fontSize: 13,
            cursor: "default",
          }}
          aria-hidden="true"
        >
          {["File", "Edit", "View", "Search", "Terminal", "Help"].map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>

        <div
          ref={outputRef}
          className="min-h-0 flex-1 overflow-y-auto p-3"
          style={{
            fontFamily:
              "'DejaVu Sans Mono', 'Ubuntu Mono', Consolas, monospace",
            fontSize: "clamp(12px, 1.6vw, 15px)",
            lineHeight: 1.4,
            color: C.text,
          }}
        >
          {lines.map((line, i) => (
            <div
              key={i}
              style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}
            >
              {line}
            </div>
          ))}

          {!busy && (
            <div style={{ whiteSpace: "pre-wrap" }}>
              {!askPass && <Prompt user={user} cwd={cwd} />}
              {askPass &&
                (askPass.type === "sudo"
                  ? "[sudo] password for pi: "
                  : "Password: ")}
              <input
                ref={inputRef}
                type={askPass ? "password" : "text"}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                aria-label="Perintah terminal"
                autoFocus
                autoCapitalize="off"
                autoCorrect="off"
                autoComplete="off"
                spellCheck={false}
                style={{
                  width: "60%",
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  padding: 0,
                  font: "inherit",
                  color: askPass ? "transparent" : C.text,
                  caretColor: C.text,
                }}
              />
            </div>
          )}
        </div>
      </div>
    </WindowFrame>
  );
}
