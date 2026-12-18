import { useCallback, useEffect, useState } from "react";

const WINDOW_SIZES = {
  notepad: { width: 420, height: 288 },
  terminal: { width: 700, height: 480 },
  firefox: { width: 720, height: 500 },
  files: { width: 750, height: 500 },
  osint: { width: 740, height: 530 },
  tryhackme: { width: 700, height: 520 },
  hackthebox: { width: 700, height: 480 },
};

const WINDOW_IDS = Object.keys(WINDOW_SIZES);
const MIN_WIDTH = 320;
const MIN_HEIGHT = 200;

function createInitialWindows() {
  return Object.fromEntries(
    WINDOW_IDS.map((id) => [
      id,
      {
        open: false,
        minimized: false,
        maximized: false,
        bounds: { x: 0, y: 0, width: 0, height: 0 },
        previousBounds: null,
        zIndex: 0,
        restoreCount: 0,
      },
    ]),
  );
}

function getDesktopArea(panelRef, desktopRef) {
  const panelRect = panelRef.current?.getBoundingClientRect();
  const desktopRect = desktopRef.current?.getBoundingClientRect();
  const left = desktopRect?.left ?? 0;
  const right = desktopRect?.right ?? window.innerWidth;
  const top = panelRect?.bottom ?? desktopRect?.top ?? 0;
  const bottom = window.innerHeight;

  return {
    x: left,
    y: top,
    width: Math.max(0, right - left),
    height: Math.max(0, bottom - top),
  };
}

function clampBounds(bounds, area) {
  const minWidth = Math.min(MIN_WIDTH, area.width);
  const minHeight = Math.min(MIN_HEIGHT, area.height);
  const width = Math.min(Math.max(bounds.width, minWidth), area.width);
  const height = Math.min(Math.max(bounds.height, minHeight), area.height);

  return {
    x: Math.min(Math.max(bounds.x, area.x), area.x + area.width - width),
    y: Math.min(Math.max(bounds.y, area.y), area.y + area.height - height),
    width,
    height,
  };
}

function focusWindowInState(windows, id) {
  const visibleIds = Object.entries(windows)
    .filter(([windowId, state]) => state.open && !state.minimized && windowId !== id)
    .sort(([, first], [, second]) => first.zIndex - second.zIndex)
    .map(([windowId]) => windowId);

  if (windows[id]?.open && !windows[id].minimized) visibleIds.push(id);

  const next = { ...windows };
  visibleIds.forEach((windowId, index) => {
    next[windowId] = { ...next[windowId], zIndex: index + 1 };
  });
  return next;
}

export default function useWindowManager({ panelRef, desktopRef }) {
  const [windows, setWindows] = useState(createInitialWindows);
  const getArea = useCallback(
    () => getDesktopArea(panelRef, desktopRef),
    [desktopRef, panelRef],
  );
  const fitBounds = useCallback(
    (bounds) => clampBounds(bounds, getArea()),
    [getArea],
  );

  const openWindow = useCallback(
    (id) => {
      const size = WINDOW_SIZES[id];
      if (!size) throw new Error(`Unknown window id: ${id}`);

      setWindows((current) => {
        const area = getArea();
        const existing = current[id];
        const width = Math.min(size.width, area.width);
        const height = Math.min(size.height, area.height);
        const bounds = existing.bounds.width
          ? clampBounds(existing.bounds, area)
          : {
              x: area.x + (area.width - width) / 2,
              y: area.y + (area.height - height) / 2,
              width,
              height,
            };
        const wasMinimized = existing.open && existing.minimized;
        const next = {
          ...current,
          [id]: {
            ...existing,
            open: true,
            minimized: false,
            bounds: existing.open && existing.maximized ? area : bounds,
            restoreCount: existing.restoreCount + (wasMinimized ? 1 : 0),
          },
        };
        return focusWindowInState(next, id);
      });
    },
    [getArea],
  );

  const minimizeWindow = useCallback((id) => {
    setWindows((current) => ({
      ...current,
      [id]: { ...current[id], minimized: true },
    }));
  }, []);

  const restoreWindow = useCallback(
    (id) => {
      setWindows((current) => {
        const existing = current[id];
        if (!existing?.open) return current;
        const next = {
          ...current,
          [id]: {
            ...existing,
            minimized: false,
            restoreCount: existing.restoreCount + (existing.minimized ? 1 : 0),
          },
        };
        return focusWindowInState(next, id);
      });
    },
    [],
  );

  const closeWindow = useCallback((id) => {
    setWindows((current) => {
      const existing = current[id];
      if (!existing) return current;
      return {
        ...current,
        [id]: {
          ...existing,
          open: false,
          minimized: false,
          maximized: false,
          bounds: existing.maximized
            ? existing.previousBounds ?? existing.bounds
            : existing.bounds,
          previousBounds: null,
        },
      };
    });
  }, []);

  const toggleMaximize = useCallback(
    (id) => {
      setWindows((current) => {
        const existing = current[id];
        if (!existing?.open || existing.minimized) return current;
        if (existing.maximized) {
          return {
            ...current,
            [id]: {
              ...existing,
              maximized: false,
              bounds: clampBounds(
                existing.previousBounds ?? existing.bounds,
                getArea(),
              ),
              previousBounds: null,
            },
          };
        }

        return {
          ...current,
          [id]: {
            ...existing,
            maximized: true,
            previousBounds: existing.bounds,
            bounds: getArea(),
          },
        };
      });
    },
    [getArea],
  );

  const updateBounds = useCallback((id, bounds) => {
    setWindows((current) => {
      const existing = current[id];
      if (!existing?.open || existing.maximized) return current;
      return { ...current, [id]: { ...existing, bounds } };
    });
  }, []);

  const focusWindow = useCallback((id) => {
    setWindows((current) => focusWindowInState(current, id));
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const area = getArea();
      setWindows((current) => {
        const next = { ...current };
        WINDOW_IDS.forEach((id) => {
          const existing = current[id];
          if (!existing.open) return;
          next[id] = {
            ...existing,
            bounds: existing.maximized
              ? area
              : clampBounds(existing.bounds, area),
            previousBounds: existing.previousBounds
              ? clampBounds(existing.previousBounds, area)
              : null,
          };
        });
        return next;
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [getArea]);

  return {
    windows,
    openWindow,
    minimizeWindow,
    restoreWindow,
    closeWindow,
    toggleMaximize,
    updateBounds,
    focusWindow,
    getDesktopArea: getArea,
    clampBounds: fitBounds,
  };
}
