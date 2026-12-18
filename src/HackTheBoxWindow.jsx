import { useMemo } from "react";
import WindowFrame from "./WindowFrame";
import HtbWave from "./HtbWave";

export default function HackTheBoxWindow({ manager }) {
  // Generate particles based on spec
  const particles = useMemo(
    () =>
      Array.from({ length: 20 }).map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: 2 + Math.random() * 2,
        delay: Math.random() * -2,
        duration: 3 + Math.random() * 2,
      })),
    [],
  );

  return (
    <WindowFrame
      id="hackthebox"
      title="HackTheBox"
      manager={manager}
      frameClassName="rounded-[12px]"
      frameStyle={{
        borderRadius: 12,
        boxShadow:
          "0 24px 80px rgba(159, 239, 0, 0.3), 0 0 0 1px rgba(159,239,0,0.2)",
        background: "#141d2b",
      }}
      titleBarClassName="flex h-[38px] shrink-0 items-center justify-between overflow-hidden"
      titleBarStyle={{
        background: "linear-gradient(135deg, #0a1628, #111d2e)",
        borderBottom: "1px solid rgba(159, 239, 0, 0.2)",
      }}
      controlsClassName="flex h-full shrink-0"
      buttonClassName="flex h-full items-center justify-center text-gray-400 transition-colors hover:bg-white/10"
      closeButtonClassName="hover:bg-[#e81123] hover:text-white"
      buttonWidth={45}
      titleContent={
        <div
          className="flex min-w-0 items-center pl-[16px] pr-2"
          style={{ fontFamily: "monospace", fontSize: 13 }}
        >
          <span className="shrink-0" style={{ color: "#9fef00" }}>{`{ `}</span>
          <span className="truncate text-white">HackTheBox</span>
          <span className="shrink-0" style={{ color: "#9fef00" }}>{` }`}</span>
        </div>
      }
    >
      <style>{`
        @keyframes floatHTB {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @container htb-window (max-width: 640px) {
          .htb-stats-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        }
        @container htb-window (max-width: 380px) {
          .htb-stats-grid { grid-template-columns: minmax(0, 1fr) !important; }
        }
        @container htb-window (max-width: 520px) {
          .htb-banner-content {
            align-items: stretch !important;
            flex-direction: column;
            justify-content: flex-start !important;
            gap: clamp(10px, 3cqi, 18px);
          }
          .htb-rank-progress {
            align-items: flex-start !important;
            text-align: left !important;
          }
        }
      `}</style>

      {/* Window Body */}
      <div
        className="htb-window-body h-full flex min-h-0 flex-1 flex-col overflow-y-auto"
        style={{
          background: "#141d2b",
          containerType: "inline-size",
          containerName: "htb-window",
        }}
      >
        {/* Top Banner */}
        <div
          className="htb-banner relative flex shrink-0"
          style={{
            minHeight: 160,
            background: "linear-gradient(180deg, #1a2d45 0%, #0f1d2d 100%)",
            borderBottom: "1px solid rgba(159, 239, 0, 0.13)",
            overflow: "hidden",
            padding: "clamp(12px, 1.8cqi, 20px) clamp(12px, 2.2cqi, 24px)",
          }}
        >
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <HtbWave />
          </div>

          {/* Left Side */}
          <div
            className="htb-banner-content relative z-10 flex w-full items-center"
            style={{ justifyContent: "space-between" }}
          >
            <div className="htb-banner-profile flex items-center">
              {/* Profile Avatar wrapper (Circle) */}
              <div
                style={{
                  position: "relative",
                  width: "clamp(56px, 12cqi, 90px)",
                  height: "clamp(56px, 12cqi, 90px)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  filter: "drop-shadow(0 0 15px rgba(159, 239, 0, 0.6))",
                  borderRadius: "50%",
                  background: "#9fef00",
                  marginRight: "clamp(8px, 2.8cqi, 20px)",
                }}
              >
                {/* Inner Image Container */}
                <div
                  style={{
                    position: "absolute",
                    inset: "4px", // border width
                    borderRadius: "50%",
                    background: "#141d2b",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src="/images/profile2.png"
                    alt="Profile"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
              </div>

              <div
                className="flex flex-col"
                style={{ marginLeft: "clamp(8px, 2.8cqi, 20px)" }}
              >
                <span
                  style={{
                    fontSize: "clamp(14px, 2.8cqi, 20px)",
                    color: "#9fef00",
                    fontFamily: "monospace",
                    fontWeight: "bold",
                  }}
                >
                  MR.Key
                </span>
                <span
                  style={{
                    fontSize: "clamp(9px, 1.55cqi, 11px)",
                    color: "#4a5568",
                    fontFamily: "monospace",
                    letterSpacing: "clamp(1px, 0.4cqi, 3px)",
                    marginTop: "clamp(2px, 0.55cqi, 4px)",
                  }}
                >
                  HTB RANK
                </span>
              </div>
            </div>

            {/* Right Side: Rank Progress */}
            <div className="htb-rank-progress flex flex-col items-end text-right">
              <span
                style={{
                  color: "#4a5568",
                  fontSize: "clamp(9px, 1.55cqi, 11px)",
                  fontFamily: "monospace",
                  letterSpacing: "clamp(1px, 0.3cqi, 2px)",
                }}
              >
                RANK PROGRESS
              </span>
              <span
                style={{
                  color: "#9fef00",
                  fontSize: "clamp(10px, 1.85cqi, 13px)",
                  fontFamily: "monospace",
                  marginTop: "clamp(2px, 0.55cqi, 4px)",
                  marginBottom: "clamp(5px, 1.1cqi, 8px)",
                }}
              >
                50% towards Pro Hacker
              </span>
              <div
                style={{
                  width: "clamp(120px, 28cqi, 200px)",
                  height: 4,
                  background: "#1a2d45",
                  borderRadius: 2,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: "50%",
                    height: "100%",
                    background: "#9fef00",
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div
          className="htb-stats-grid min-h-0 flex-1 overflow-auto"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: 1,
            minHeight: "clamp(120px, 25cqi, 240px)",
            background: "#0a1628",
          }}
        >
          {/* Card 1 */}
          <div
            className="flex flex-col items-center justify-center"
            style={{
              background: "#141d2b",
              padding: "clamp(10px, 2cqi, 20px) clamp(8px, 1.4cqi, 16px)",
              textAlign: "center",
            }}
          >
            <span
              style={{
                fontSize: "clamp(20px, 2.8cqi, 28px)",
                color: "#f59e0b",
              }}
            >
              🏆
            </span>
            <span
              style={{
                fontSize: "clamp(18px, 2.6cqi, 26px)",
                fontWeight: "bold",
                color: "#ffffff",
                fontFamily: "monospace",
                marginTop: "clamp(4px, 0.8cqi, 8px)",
              }}
            >
              #3546
            </span>
            <span
              style={{
                color: "#4a5568",
                fontSize: "clamp(8px, 1cqi, 10px)",
                fontFamily: "monospace",
                letterSpacing: "clamp(0.5px, 0.15cqi, 1.5px)",
                marginTop: "clamp(2px, 0.4cqi, 4px)",
              }}
            >
              GLOBAL RANKING
            </span>
          </div>

          {/* Card 2 */}
          <div
            className="flex flex-col items-center justify-center"
            style={{
              background: "#141d2b",
              padding: "clamp(10px, 2cqi, 20px) clamp(8px, 1.4cqi, 16px)",
              textAlign: "center",
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              style={{
                width: "clamp(18px, 2.4cqi, 24px)",
                height: "clamp(18px, 2.4cqi, 24px)",
              }}
            >
              <polygon
                points="12,2 22,9 18,22 6,22 2,9"
                fill="none"
                stroke="#9fef00"
                strokeWidth="1.5"
              />
            </svg>
            <span
              style={{
                fontSize: "clamp(18px, 2.6cqi, 26px)",
                fontWeight: "bold",
                color: "#ffffff",
                fontFamily: "monospace",
                marginTop: "clamp(4px, 0.8cqi, 8px)",
              }}
            >
              65
            </span>
            <span
              style={{
                color: "#4a5568",
                fontSize: "clamp(8px, 1cqi, 10px)",
                fontFamily: "monospace",
                letterSpacing: "clamp(0.5px, 0.15cqi, 1.5px)",
                marginTop: "clamp(2px, 0.4cqi, 4px)",
              }}
            >
              FINAL SCORE
            </span>
          </div>

          {/* Card 3 */}
          <div
            className="flex flex-col items-center justify-center"
            style={{
              background: "#141d2b",
              padding: "clamp(10px, 2cqi, 20px) clamp(8px, 1.4cqi, 16px)",
              textAlign: "center",
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              style={{
                width: "clamp(18px, 2.4cqi, 24px)",
                height: "clamp(18px, 2.4cqi, 24px)",
              }}
            >
              <rect
                x="3"
                y="3"
                width="18"
                height="14"
                rx="2"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="1.5"
              />
              <path d="M3 17 L3 21" stroke="#f59e0b" strokeWidth="1.5" />
            </svg>
            <span
              style={{
                fontSize: "clamp(18px, 2.6cqi, 26px)",
                fontWeight: "bold",
                color: "#f59e0b",
                fontFamily: "monospace",
                marginTop: "clamp(4px, 0.8cqi, 8px)",
              }}
            >
              11
            </span>
            <span
              style={{
                color: "#4a5568",
                fontSize: "clamp(8px, 1cqi, 10px)",
                fontFamily: "monospace",
                letterSpacing: "clamp(0.5px, 0.15cqi, 1.5px)",
                marginTop: "clamp(2px, 0.4cqi, 4px)",
              }}
            >
              USER OWNS
            </span>
          </div>

          {/* Card 4 */}
          <div
            className="flex flex-col items-center justify-center"
            style={{
              background: "#141d2b",
              padding: "clamp(10px, 2cqi, 20px) clamp(8px, 1.4cqi, 16px)",
              textAlign: "center",
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              style={{
                width: "clamp(18px, 2.4cqi, 24px)",
                height: "clamp(18px, 2.4cqi, 24px)",
              }}
            >
              <rect
                x="3"
                y="3"
                width="18"
                height="14"
                rx="2"
                fill="none"
                stroke="#60a5fa"
                strokeWidth="1.5"
              />
              <path d="M3 17 L3 21" stroke="#60a5fa" strokeWidth="1.5" />
            </svg>
            <span
              style={{
                fontSize: "clamp(18px, 2.6cqi, 26px)",
                fontWeight: "bold",
                color: "#60a5fa",
                fontFamily: "monospace",
                marginTop: "clamp(4px, 0.8cqi, 8px)",
              }}
            >
              12
            </span>
            <span
              style={{
                color: "#4a5568",
                fontSize: "clamp(8px, 1cqi, 10px)",
                fontFamily: "monospace",
                letterSpacing: "clamp(0.5px, 0.15cqi, 1.5px)",
                marginTop: "clamp(2px, 0.4cqi, 4px)",
              }}
            >
              SYSTEM OWNS
            </span>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="shrink-0 flex min-w-0 justify-between items-center gap-3"
          style={{
            height: 40,
            padding: "0 clamp(12px, 2cqi, 20px)",
            background: "#0a1628",
            borderTop: "1px solid rgba(159, 239, 0, 0.1)",
          }}
        >
          <span
            className="shrink-0"
            style={{
              color: "#9fef00",
              fontSize: 11,
              fontFamily: "monospace",
              animation: "parrotWindowBlink 2s infinite",
            }}
          >
            ● CONNECTED
          </span>
          <span
            className="min-w-0 truncate text-right"
            style={{ color: "#4a5568", fontSize: 11, fontFamily: "monospace" }}
          >
            app.hackthebox.com/profile/kholis
          </span>
        </div>
      </div>
    </WindowFrame>
  );
}
