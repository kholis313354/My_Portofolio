import React from 'react';
import {
  SiReact, SiNextdotjs, SiVuedotjs, SiAngular, SiSvelte, SiTailwindcss, SiBootstrap,
  SiJavascript, SiTypescript, SiHtml5, SiThreedotjs, SiVite,
  SiNodedotjs, SiExpress, SiNestjs, SiLaravel, SiCodeigniter, SiPhp, SiPython, SiDjango, SiFlask, SiGo, SiGraphql,
  SiPostgresql, SiMysql, SiMongodb, SiRedis, SiFirebase, SiSupabase, SiPrisma,
  SiFlutter, SiDart, SiKotlin, SiSwift, SiAndroid, SiAndroidstudio, SiApple, SiExpo,
  SiKalilinux, SiParrotsecurity, SiBurpsuite, SiMetasploit, SiHackthebox, SiTryhackme, SiOwasp, SiGnubash, SiTorbrowser,
  SiWireshark, SiSplunk, SiElastic, SiSnort, SiVirustotal, SiCisco, SiCloudflare, SiOpenvpn,
  SiDocker, SiKubernetes, SiNginx, SiGit, SiGithub, SiLinux, SiPostman, SiFigma, SiGooglecloud, SiVercel,
} from 'react-icons/si';
import {
  FaShieldAlt, FaUserSecret, FaBug, FaLock, FaNetworkWired, FaTerminal, FaSkull, FaEye,
  FaFingerprint, FaServer, FaMobileAlt, FaKey, FaSearch, FaUserShield, FaCss3Alt,
} from 'react-icons/fa';

const Txt = ({ children, color }) => (
  <span style={{ fontWeight: 'bold', color, fontSize: '0.55em', fontFamily: 'monospace' }}>{children}</span>
);

// key -> { label, group, render }
const def = (group, label, Comp, color) => ({ group, label, render: () => <Comp color={color} /> });

export const SKILL_ICON_REGISTRY = {
  // ── Frontend Web ──
  SiReact:       def('Frontend Web', 'React', SiReact, '#61dafb'),
  SiNextdotjs:   def('Frontend Web', 'Next.js', SiNextdotjs, '#ffffff'),
  SiVuedotjs:    def('Frontend Web', 'Vue.js', SiVuedotjs, '#42b883'),
  SiAngular:     def('Frontend Web', 'Angular', SiAngular, '#dd0031'),
  SiSvelte:      def('Frontend Web', 'Svelte', SiSvelte, '#ff3e00'),
  SiJavascript:  def('Frontend Web', 'JavaScript', SiJavascript, '#f7df1e'),
  SiTypescript:  def('Frontend Web', 'TypeScript', SiTypescript, '#3178c6'),
  SiHtml5:       def('Frontend Web', 'HTML5', SiHtml5, '#e34f26'),
  FaCss3Alt:     def('Frontend Web', 'CSS3', FaCss3Alt, '#1572b6'),
  SiTailwindcss: def('Frontend Web', 'Tailwind CSS', SiTailwindcss, '#38bdf8'),
  SiBootstrap:   def('Frontend Web', 'Bootstrap', SiBootstrap, '#7952b3'),
  SiThreedotjs:  def('Frontend Web', 'Three.js', SiThreedotjs, '#ffffff'),
  SiVite:        def('Frontend Web', 'Vite', SiVite, '#a855f7'),

  // ── Backend ──
  SiNodedotjs:   def('Backend', 'Node.js', SiNodedotjs, '#68a063'),
  SiExpress:     def('Backend', 'Express', SiExpress, '#ffffff'),
  SiNestjs:      def('Backend', 'NestJS', SiNestjs, '#e0234e'),
  SiLaravel:     def('Backend', 'Laravel', SiLaravel, '#ff2d20'),
  SiCodeigniter: def('Backend', 'CodeIgniter 4', SiCodeigniter, '#dd4814'),
  SiPhp:         def('Backend', 'PHP', SiPhp, '#777bb4'),
  SiPython:      def('Backend', 'Python', SiPython, '#3776ab'),
  SiDjango:      def('Backend', 'Django', SiDjango, '#0c4b33'),
  SiFlask:       def('Backend', 'Flask', SiFlask, '#ffffff'),
  SiGo:          def('Backend', 'Go', SiGo, '#00add8'),
  SiGraphql:     def('Backend', 'GraphQL', SiGraphql, '#e10098'),

  // ── Database ──
  SiPostgresql:  def('Database', 'PostgreSQL', SiPostgresql, '#336791'),
  SiMysql:       def('Database', 'MySQL', SiMysql, '#00758f'),
  SiMongodb:     def('Database', 'MongoDB', SiMongodb, '#47a248'),
  SiRedis:       def('Database', 'Redis', SiRedis, '#dc382d'),
  SiFirebase:    def('Database', 'Firebase', SiFirebase, '#ffca28'),
  SiSupabase:    def('Database', 'Supabase', SiSupabase, '#3ecf8e'),
  SiPrisma:      def('Database', 'Prisma', SiPrisma, '#ffffff'),

  // ── Mobile ──
  SiFlutter:       def('Mobile', 'Flutter', SiFlutter, '#02569b'),
  SiDart:          def('Mobile', 'Dart', SiDart, '#0175c2'),
  ReactNative:     def('Mobile', 'React Native', SiReact, '#61dafb'),
  SiExpo:          def('Mobile', 'Expo', SiExpo, '#ffffff'),
  SiKotlin:        def('Mobile', 'Kotlin', SiKotlin, '#7f52ff'),
  SiSwift:         def('Mobile', 'Swift', SiSwift, '#fa7343'),
  SiAndroid:       def('Mobile', 'Android', SiAndroid, '#3ddc84'),
  SiAndroidstudio: def('Mobile', 'Android Studio', SiAndroidstudio, '#3ddc84'),
  SiApple:         def('Mobile', 'iOS', SiApple, '#ffffff'),
  FaMobileAlt:     def('Mobile', 'Mobile (Generic)', FaMobileAlt, '#00ffff'),

  // ── Red Team (Offensive) ──
  SiKalilinux:      def('Red Team', 'Kali Linux', SiKalilinux, '#557c94'),
  SiParrotsecurity: def('Red Team', 'Parrot OS', SiParrotsecurity, '#15e0ed'),
  SiMetasploit:     def('Red Team', 'Metasploit', SiMetasploit, '#2596cd'),
  SiBurpsuite:      def('Red Team', 'Burp Suite', SiBurpsuite, '#ff6633'),
  Nmap:             { group: 'Red Team', label: 'Nmap', render: () => <FaSearch color="#4682b4" /> },
  SiHackthebox:     def('Red Team', 'Hack The Box', SiHackthebox, '#9fef00'),
  SiTryhackme:      def('Red Team', 'TryHackMe', SiTryhackme, '#ff0000'),
  SiOwasp:          def('Red Team', 'OWASP', SiOwasp, '#ffffff'),
  FaUserSecret:     def('Red Team', 'Penetration Tester', FaUserSecret, '#ff3355'),
  FaBug:            def('Red Team', 'Bug Hunting / Exploit', FaBug, '#ff4d4d'),
  FaSkull:          def('Red Team', 'Red Team Ops', FaSkull, '#ff0033'),
  RedShield:        def('Red Team', 'Red Team (CTF)', FaShieldAlt, '#ff0000'),
  SiGnubash:        def('Red Team', 'Bash Scripting', SiGnubash, '#4eaa25'),
  SiTorbrowser:     def('Red Team', 'Tor / OSINT', SiTorbrowser, '#7d4698'),
  FaKey:            def('Red Team', 'Password Cracking', FaKey, '#ffb000'),

  // ── Blue Team (Defensive) ──
  BlueShield:     def('Blue Team', 'Blue Team (CTF)', FaShieldAlt, '#00ffff'),
  FaUserShield:   def('Blue Team', 'SOC Analyst', FaUserShield, '#00b4d8'),
  SiWireshark:    def('Blue Team', 'Wireshark', SiWireshark, '#1679a7'),
  SiSplunk:       def('Blue Team', 'Splunk (SIEM)', SiSplunk, '#65a637'),
  SiElastic:      def('Blue Team', 'Elastic / ELK', SiElastic, '#fec514'),
  SiSnort:        def('Blue Team', 'Snort (IDS)', SiSnort, '#f6a7aa'),
  SiVirustotal:   def('Blue Team', 'VirusTotal', SiVirustotal, '#394eff'),
  FaEye:          def('Blue Team', 'Threat Hunting', FaEye, '#00e5ff'),
  FaFingerprint:  def('Blue Team', 'Digital Forensics', FaFingerprint, '#7dd3fc'),
  FaLock:         def('Blue Team', 'Hardening / Crypto', FaLock, '#38bdf8'),
  FaNetworkWired: def('Blue Team', 'Network Security', FaNetworkWired, '#22d3ee'),
  SiCisco:        def('Blue Team', 'Cisco / Networking', SiCisco, '#1ba0d7'),
  SiCloudflare:   def('Blue Team', 'Cloudflare / WAF', SiCloudflare, '#f38020'),
  SiOpenvpn:      def('Blue Team', 'OpenVPN', SiOpenvpn, '#ea7e20'),

  // ── DevOps & Tools ──
  SiDocker:      def('DevOps & Tools', 'Docker', SiDocker, '#2496ed'),
  SiKubernetes:  def('DevOps & Tools', 'Kubernetes', SiKubernetes, '#326ce5'),
  SiNginx:       def('DevOps & Tools', 'Nginx', SiNginx, '#009639'),
  SiLinux:       def('DevOps & Tools', 'Linux', SiLinux, '#fcc624'),
  FaTerminal:    def('DevOps & Tools', 'Terminal / CLI', FaTerminal, '#00ff88'),
  FaServer:      def('DevOps & Tools', 'Server Admin', FaServer, '#a3a3a3'),
  SiGit:         def('DevOps & Tools', 'Git', SiGit, '#f05032'),
  SiGithub:      def('DevOps & Tools', 'GitHub', SiGithub, '#ffffff'),
  SiPostman:     def('DevOps & Tools', 'Postman', SiPostman, '#ff6c37'),
  SiFigma:       def('DevOps & Tools', 'Figma', SiFigma, '#f24e1e'),
  SiGooglecloud: def('DevOps & Tools', 'Google Cloud', SiGooglecloud, '#4285f4'),
  SiVercel:      def('DevOps & Tools', 'Vercel', SiVercel, '#ffffff'),
};

// Backward compatibility with keys saved by the old form
const LEGACY = {
  FaReact: 'SiReact', FaNodeJs: 'SiNodedotjs', FaLaravel: 'SiLaravel', FaShieldAlt: 'BlueShield',
  FaHtml5: 'SiHtml5', '3D': 'SiThreedotjs', CI4: 'SiCodeigniter',
};

export const SKILL_ICON_GROUPS = Object.entries(SKILL_ICON_REGISTRY).reduce((acc, [key, v]) => {
  (acc[v.group] ||= []).push({ key, label: v.label });
  return acc;
}, {});

export function renderSkillIcon(key, fallbackName = '') {
  const k = SKILL_ICON_REGISTRY[key] ? key : LEGACY[key];
  if (k && SKILL_ICON_REGISTRY[k]) return SKILL_ICON_REGISTRY[k].render();
  const initials = (fallbackName || '?').slice(0, 3).toUpperCase();
  return <Txt color="#00ffff">{initials}</Txt>;
}
