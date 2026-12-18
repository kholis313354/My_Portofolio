import { useState } from "react";

export default function WorkspaceSwitcher() {
  const [activeWorkspace, setActiveWorkspace] = useState(4);

  return (
    <div
      className="hidden h-[22px] shrink-0 items-center gap-px lg:flex"
      role="group"
      aria-label="Workspaces"
    >
      {[1, 2, 3, 4].map((workspace) => (
        <button
          key={workspace}
          type="button"
          aria-label={`Workspace ${workspace}`}
          aria-pressed={activeWorkspace === workspace}
          onClick={() => setActiveWorkspace(workspace)}
          className={`flex h-[22px] w-[33px] items-center justify-center text-[10px] font-mono text-white transition-colors ${
            activeWorkspace === workspace
              ? "bg-[#2e8b57]"
              : "bg-[#45494d] hover:bg-[#555a5f]"
          }`}
        >
          {workspace}
        </button>
      ))}
    </div>
  );
}
