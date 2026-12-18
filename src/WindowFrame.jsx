import { useRef } from "react";

const MIN_WIDTH = 320;
const MIN_HEIGHT = 200;

const RESIZE_HANDLES = [
  { direction: "n", className: "left-2 right-2 top-0 h-2 cursor-n-resize" },
  { direction: "s", className: "bottom-0 left-2 right-2 h-2 cursor-s-resize" },
  { direction: "e", className: "bottom-2 right-0 top-2 w-2 cursor-e-resize" },
  { direction: "w", className: "bottom-2 left-0 top-2 w-2 cursor-w-resize" },
  { direction: "ne", className: "right-0 top-0 h-3 w-3 cursor-ne-resize" },
  { direction: "nw", className: "left-0 top-0 h-3 w-3 cursor-nw-resize" },
  { direction: "se", className: "bottom-0 right-0 h-3 w-3 cursor-se-resize" },
  { direction: "sw", className: "bottom-0 left-0 h-3 w-3 cursor-sw-resize" },
];

export default function WindowFrame({
  id,
  title,
  manager,
  titleContent,
  titleBarClassName = "flex h-[32px] shrink-0 items-center justify-between bg-[#2d2d2d] px-2",
  titleBarStyle,
  controlsClassName = "flex h-full shrink-0",
  buttonClassName = "flex h-6 w-6 items-center justify-center rounded text-gray-400 transition-colors hover:bg-white/10",
  closeButtonClassName = "hover:bg-[#e81123] hover:text-white",
  buttonWidth = 24,
  frameClassName = "border border-gray-600 bg-[#1e1e1e] shadow-2xl",
  frameStyle,
  onClose,
  children,
}) {
  const interactionRef = useRef(null);
  const windowState = manager.windows[id];
  if (!windowState?.open) return null;

  const startInteraction = (event, type, direction = null) => {
    if (event.button !== 0 || (type === "drag" && windowState.maximized)) return;
    if (type === "drag" && event.target.closest("button")) return;

    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    interactionRef.current = {
      type,
      direction,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      bounds: windowState.bounds,
    };
  };

  const moveInteraction = (event) => {
    const interaction = interactionRef.current;
    if (!interaction || interaction.pointerId !== event.pointerId) return;

    const { bounds } = interaction;
    const area = manager.getDesktopArea();
    const deltaX = event.clientX - interaction.startX;
    const deltaY = event.clientY - interaction.startY;

    if (interaction.type === "drag") {
      manager.updateBounds(id, manager.clampBounds({
        ...bounds,
        x: bounds.x + deltaX,
        y: bounds.y + deltaY,
      }));
      return;
    }

    const { direction } = interaction;
    const minWidth = Math.min(MIN_WIDTH, area.width);
    const minHeight = Math.min(MIN_HEIGHT, area.height);
    let left = bounds.x;
    let right = bounds.x + bounds.width;
    let top = bounds.y;
    let bottom = bounds.y + bounds.height;

    if (direction.includes("e")) {
      right = Math.min(
        Math.max(right + deltaX, bounds.x + minWidth),
        area.x + area.width,
      );
    }
    if (direction.includes("w")) {
      left = Math.max(
        Math.min(left + deltaX, right - minWidth),
        area.x,
      );
    }
    if (direction.includes("s")) {
      bottom = Math.min(
        Math.max(bottom + deltaY, bounds.y + minHeight),
        area.y + area.height,
      );
    }
    if (direction.includes("n")) {
      top = Math.max(
        Math.min(top + deltaY, bottom - minHeight),
        area.y,
      );
    }

    manager.updateBounds(id, {
      x: left,
      y: top,
      width: right - left,
      height: bottom - top,
    });
  };

  const finishInteraction = (event) => {
    if (interactionRef.current?.pointerId !== event.pointerId) return;
    interactionRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const pointerHandlers = (type, direction = null) => ({
    onPointerDown: (event) => startInteraction(event, type, direction),
    onPointerMove: moveInteraction,
    onPointerUp: finishInteraction,
    onPointerCancel: finishInteraction,
  });

  return (
    <div
      className={`pointer-events-auto fixed flex flex-col overflow-hidden ${frameClassName} ${
        windowState.minimized ? "invisible pointer-events-none" : ""
      }`}
      style={{
        ...frameStyle,
        left: windowState.bounds.x,
        top: windowState.bounds.y,
        width: windowState.bounds.width,
        height: windowState.bounds.height,
        zIndex: windowState.zIndex,
        animation: "parrotWindowBounceIn 0.3s ease-out",
      }}
      onPointerDownCapture={() => manager.focusWindow(id)}
    >
      <style>{`
        @keyframes parrotWindowBounceIn {
          from { opacity: 0; transform: scale(0.96); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes parrotWindowBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.35; }
        }
      `}</style>
      <div
        {...pointerHandlers("drag")}
        onDoubleClick={(event) => {
          if (!event.target.closest("button")) manager.toggleMaximize(id);
        }}
        className={`relative z-10 shrink-0 cursor-move touch-none select-none ${titleBarClassName}`}
        style={titleBarStyle}
      >
        <div className="min-w-0 flex-1 overflow-hidden">{titleContent}</div>
        <div className={controlsClassName}>
          <button
            type="button"
            title={`Minimize ${title}`}
            aria-label={`Minimize ${title} window`}
            onClick={() => manager.minimizeWindow(id)}
            className={buttonClassName}
            style={{ width: buttonWidth }}
          >
            <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
              <path d="M19 13H5v-2h14v2z" />
            </svg>
          </button>
          <button
            type="button"
            title={windowState.maximized ? `Restore ${title}` : `Maximize ${title}`}
            aria-label={
              windowState.maximized
                ? `Restore ${title} window`
                : `Maximize ${title} window`
            }
            onClick={() => manager.toggleMaximize(id)}
            className={buttonClassName}
            style={{ width: buttonWidth }}
          >
            <svg
              viewBox="0 0 24 24"
              width="11"
              height="11"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              {windowState.maximized ? (
                <>
                  <rect x="7" y="3" width="14" height="14" rx="1" />
                  <path d="M17 17v3H3V6h3" />
                </>
              ) : (
                <rect x="3" y="3" width="18" height="18" rx="1" />
              )}
            </svg>
          </button>
          <button
            type="button"
            title={`Close ${title}`}
            aria-label={`Close ${title} window`}
            onClick={() => (onClose ? onClose() : manager.closeWindow(id))}
            className={`${buttonClassName} ${closeButtonClassName}`}
            style={{ width: buttonWidth }}
          >
            <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
            </svg>
          </button>
        </div>
      </div>
      <div className="min-h-0 min-w-0 flex-1">{children}</div>
      {!windowState.maximized &&
        RESIZE_HANDLES.map(({ direction, className }) => (
          <div
            key={direction}
            {...pointerHandlers("resize", direction)}
            className={`absolute z-20 touch-none ${className}`}
          />
        ))}
    </div>
  );
}
