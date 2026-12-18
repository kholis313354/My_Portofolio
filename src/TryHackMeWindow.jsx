import WindowFrame from "./WindowFrame";
import BinaryEyeBanner from "./BinaryEyeBanner";

const EYE_CONFIG = {
  color: "#ff2a1f",
  eyeX: 0.5,
  eyeY: 0.2,
  eyeSize: 0.11,
  leftFade: 0.2,
  eyeGap: 0.36,
  blinkMinDelay: 1500,
};

const TRYHACKME_PROFILE = {
  name: "Kholis",
  title: "[0xD][GOD]",
  avatar: "/images/profile2.png",
  url: "tryhackme.com/p/kholis",
  description:
    "Cybersecurity Enthusiast | Ethical Hacking | CTF Player. Passionate about penetration testing, web security, and continuous learning through hands-on labs on TryHackMe and Hack The Box.",
  socials: [
    { name: "X", icon: "x", url: "" },
    { name: "Instagram", icon: "instagram", url: "https://www.instagram.com/" },
    {
      name: "LinkedIn",
      icon: "linkedin",
      url: "https://www.linkedin.com/in/kholis-kamaluddin-wahib-182905453/",
    },
    { name: "GitHub", icon: "github", url: "https://github.com/kholis313354" },
    { name: "Website", icon: "website", url: "http://localhost:5173/" },
  ],
  stats: [
    { label: "Rank", icon: "🏆", value: "31354", badge: "top 1%" },
    { label: "Badges", icon: "🔰", value: "21" },
    { label: "Streak", icon: "🔥", value: "11", subtitle: "day streak" },
    { label: "Completed rooms", icon: "📗", value: "120" },
  ],
};

const PROFILE_ACTION_BUTTON_CLASS =
  "rounded-md border border-[#444] bg-[#1e1e2e] px-3 py-[5px] font-mono text-[11px] text-[#ccc] transition-colors hover:bg-white/10";

function IndonesiaFlag() {
  return (
    <svg
      aria-label="Indonesia"
      className="inline-block h-3 w-[18px] shrink-0"
      role="img"
      viewBox="0 0 18 12"
    >
      <rect width="18" height="6" fill="#ed1c24" />
      <rect y="6" width="18" height="6" fill="#fff" />
    </svg>
  );
}

function ProfileBanner({ profile, paused }) {
  return (
    <section className="thm-cover relative flex-[1.2] min-h-0 overflow-hidden border-b border-[#c11111] bg-[linear-gradient(135deg,#0d1117_0%,#1a0a20_50%,#0d1117_100%)]">
      <BinaryEyeBanner paused={paused} config={EYE_CONFIG} />
      <div className="thm-profile-overlay absolute inset-x-0 bottom-0 z-10 flex items-end gap-4 bg-[linear-gradient(0deg,#0d0d1a_0%,#0d0d1ae6_72%,transparent_100%)] px-4 pb-4 pt-12">
        <div className="relative shrink-0">
          <img
            src={profile.avatar}
            alt={`${profile.name} profile`}
            className="thm-profile-avatar h-[72px] w-[72px] rounded-full border-[3px] border-[#c11111] object-cover shadow-[0_0_20px_rgba(193,17,17,0.4)]"
          />
          <div className="absolute -bottom-1 -left-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#12121f] bg-[linear-gradient(135deg,#8b5cf6,#c11111)] text-[10px]">
            👑
          </div>
        </div>

        <div className="thm-profile-content flex min-w-0 flex-col items-start gap-2">
          <div className="thm-profile-heading flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-mono text-[22px] font-bold text-white">
              {profile.name}
            </span>
            <span className="flex items-center gap-1 font-mono text-sm text-[#9fef00]">
              {profile.title}
              <IndonesiaFlag />
            </span>
          </div>

          <p className="thm-profile-description line-clamp-2 max-w-[560px] font-mono text-sm leading-snug text-gray-300">
            {profile.description}
          </p>

          <div className="thm-profile-social-actions flex flex-wrap items-center gap-2">
            <nav aria-label="Social links" className="flex items-center gap-1.5">
              {profile.socials
                .filter(({ url }) => isUsableSocialUrl(url))
                .map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="thm-profile-social inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/20 text-gray-300 transition-colors hover:border-[#c11111] hover:bg-[#c11111]/15 hover:text-white"
                  >
                    <SocialIcon name={social.icon} />
                  </a>
                ))}
            </nav>

            <div className="flex flex-wrap gap-2">
              <button type="button" className={PROFILE_ACTION_BUTTON_CLASS}>
                📋 Get profile badge ID
              </button>
              <button type="button" className={PROFILE_ACTION_BUTTON_CLASS}>
                ↗ Share room badges
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialIcon({ name }) {
  switch (name) {
    case "x":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="currentColor">
          <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.35L5.62 22H2.5l7.25-8.29L1.8 2h6.4l4.43 6.72L18.9 2Zm-1.1 18h1.73L7.28 3.9H5.42L17.8 20Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="currentColor">
          <path d="M5.2 3.5a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2ZM3.4 9h3.7v11.5H3.4V9Zm5.9 0h3.5v1.6h.1c.5-.9 1.7-1.9 3.5-1.9 3.7 0 4.4 2.4 4.4 5.5v6.3h-3.7v-5.6c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9v5.7H9.3V9Z" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="currentColor">
          <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.2.8-.5v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.6-1.3-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.5 1.2 3.1.9.1-.7.4-1.2.7-1.5-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.4.3.8 1 .8 2v3c0 .3.2.6.8.5A11.1 11.1 0 0 0 12 .9Z" />
        </svg>
      );
    case "website":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="12" cy="12" r="9" />
          <path d="M3.5 9h17M3.5 15h17M12 3c2.2 2.4 3.2 5.4 3.2 9s-1 6.6-3.2 9c-2.2-2.4-3.2-5.4-3.2-9s1-6.6 3.2-9Z" />
        </svg>
      );
    default:
      return null;
  }
}

function isUsableSocialUrl(url) {
  const normalizedUrl = url?.trim().toLowerCase();
  return Boolean(
    normalizedUrl &&
      normalizedUrl !== "#" &&
      !normalizedUrl.includes("example.com") &&
      !normalizedUrl.includes("yourusername"),
  );
}

function StatCard({ label, icon, value, badge, subtitle }) {
  return (
    <article
      data-has-badge={Boolean(badge)}
      className="thm-stat-card relative grid min-h-0 min-w-0 place-items-center bg-[#12121f] p-2 text-center"
    >
      {badge && (
        <span className="thm-stat-badge absolute right-2 top-2 rounded bg-[#9fef00] px-2 py-0.5 font-mono text-[10px] font-bold text-black">
          {badge}
        </span>
      )}
      <div className="thm-stat-content flex flex-col items-center">
        <div className="thm-stat-label font-mono text-[13px] leading-tight text-[#aaa]">
          {label}
        </div>
        <div className="mt-2 flex items-center">
          <span className="thm-stat-icon text-[26px]">{icon}</span>
          <span className="thm-stat-value ml-2 font-mono text-[26px] font-bold text-white">
            {value}
          </span>
        </div>
        {subtitle && (
          <div className="thm-stat-subtitle mt-1 font-mono text-[11px] text-[#666]">
            {subtitle}
          </div>
        )}
      </div>
    </article>
  );
}

function StatsGrid({ stats }) {
  return (
    <section
      aria-label="TryHackMe statistics"
      className="thm-stat-grid grid min-h-0 flex-1 auto-rows-fr grid-cols-2 gap-px bg-[#222235]"
    >
      {stats.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </section>
  );
}

function StatusBar({ url }) {
  return (
    <footer className="flex h-10 shrink-0 items-center justify-between gap-2 border-t border-[#c1111144] bg-[#0d0d1a] px-3">
      <span className="shrink-0 animate-[parrotWindowBlink_2s_infinite] font-mono text-[10px] text-[#c11111]">
        ● CONNECTED
      </span>
      <span className="shrink-0 whitespace-nowrap font-mono text-[10px] text-[#666]">
        {url}
      </span>
    </footer>
  );
}

export default function TryHackMeWindow({ manager }) {
  const paused = Boolean(manager.windows.tryhackme?.minimized);

  return (
    <WindowFrame
      id="tryhackme"
      title="TryHackMe"
      manager={manager}
      frameClassName="rounded-[12px] bg-[#1a1a2e] shadow-[0_24px_80px_rgba(193,17,17,0.4),0_0_0_1px_rgba(193,17,17,0.3)]"
      titleBarClassName="flex h-[38px] shrink-0 touch-none select-none items-center justify-between overflow-hidden border-b border-[#c11111] bg-[linear-gradient(135deg,#0d0d1a,#1a0a0a)]"
      controlsClassName="flex h-full shrink-0"
      buttonClassName="flex h-full items-center justify-center text-gray-400 transition-colors hover:bg-white/10"
      closeButtonClassName="hover:bg-[#e81123] hover:text-white"
      buttonWidth={45}
      titleContent={
        <div className="flex min-w-0 items-center pl-4 font-mono text-sm font-bold pointer-events-none">
          <span className="text-[#c11111]">Try</span>
          <span className="text-white">HackMe</span>
        </div>
      }
    >
      <div className="thm-window-container flex h-full min-h-0 flex-1 flex-col overflow-hidden bg-[#12121f]">
        <style>{`
          .thm-window-container {
            container-name: thm-window;
            container-type: size;
          }
          .thm-stat-content[data-has-badge="true"] {
            padding-top: 20px;
          }
          @container thm-window (max-height: 561.98px) {
            .thm-profile-description {
              display: none;
            }
            .thm-stat-grid {
              grid-template-columns: repeat(4, minmax(0, 1fr));
            }
            .thm-stat-card {
              padding: 6px 4px;
            }
            .thm-stat-content[data-has-badge="true"] {
              padding-top: 16px;
            }
            .thm-stat-badge {
              top: 4px;
              right: 4px;
              padding: 1px 5px;
              font-size: 9px;
            }
            .thm-stat-label {
              font-size: 11px;
            }
            .thm-stat-icon,
            .thm-stat-value {
              font-size: 22px;
            }
            .thm-stat-subtitle {
              font-size: 10px;
            }
          }
          @container thm-window (max-width: 639.98px) {
            .thm-profile-overlay {
              flex-direction: row;
              align-items: flex-end;
              gap: 8px;
              padding-top: 28px;
              padding-bottom: 12px;
              text-align: left;
            }
            .thm-profile-avatar {
              width: 56px;
              height: 56px;
            }
            .thm-profile-content {
              align-items: flex-start;
            }
            .thm-profile-heading,
            .thm-profile-social-actions {
              justify-content: flex-start;
            }
            .thm-profile-description {
              display: none;
            }
            .thm-stat-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }
            .thm-stat-card {
              padding: 8px 4px;
            }
            .thm-stat-content[data-has-badge="true"] {
              padding-top: 16px;
            }
            .thm-stat-badge {
              top: 4px;
              right: 4px;
              padding: 1px 5px;
              font-size: 9px;
            }
            .thm-stat-icon,
            .thm-stat-value {
              font-size: 22px;
            }
          }
          @container thm-window (max-width: 639.98px) and (max-height: 561.98px) {
            .thm-profile-overlay {
              gap: 6px;
              padding-top: 20px;
              padding-bottom: 8px;
            }
            .thm-stat-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }
            .thm-stat-card {
              padding: 4px 2px;
            }
            .thm-stat-content[data-has-badge="true"] {
              padding-top: 14px;
            }
            .thm-stat-label {
              font-size: 10px;
            }
            .thm-stat-icon,
            .thm-stat-value {
              font-size: 18px;
            }
            .thm-stat-subtitle {
              font-size: 9px;
            }
          }
        `}</style>
        <ProfileBanner profile={TRYHACKME_PROFILE} paused={paused} />
        <StatsGrid stats={TRYHACKME_PROFILE.stats} />
        <StatusBar url={TRYHACKME_PROFILE.url} />
      </div>
    </WindowFrame>
  );
}
