import { useEffect, useState } from "react";

const SAMPLE_COUNT = 40;
const GRAPH_HEIGHT = 20;
const COLORS = {
  cpu: {
    green: "#22c55e",
    orange: "#f59e0b",
    red: "#ef4444",
  },
  memory: "#22c55e",
};

function randomBetween(minimum, maximum) {
  return minimum + Math.random() * (maximum - minimum);
}

function createCpuSample() {
  const spike = Math.random() < 0.25;
  return {
    green: randomBetween(2, 7),
    orange: spike ? randomBetween(2, 6) : randomBetween(0, 2),
    red: spike ? randomBetween(3, 7) : randomBetween(0, 1.5),
  };
}

function createSamples() {
  return {
    cpu: Array.from({ length: SAMPLE_COUNT }, createCpuSample),
    ram: Array.from({ length: SAMPLE_COUNT }, () => randomBetween(12, 16)),
    swap: Array.from({ length: SAMPLE_COUNT }, () => randomBetween(0.5, 2.5)),
  };
}

function CpuBars({ samples }) {
  return samples.map((sample, index) => {
    const orangeTop = sample.green + sample.orange;
    const totalHeight = orangeTop + sample.red;

    return (
      <g key={index}>
        <rect
          x={index}
          y={GRAPH_HEIGHT - sample.green}
          width="1"
          height={sample.green}
          fill={COLORS.cpu.green}
        />
        <rect
          x={index}
          y={GRAPH_HEIGHT - orangeTop}
          width="1"
          height={sample.orange}
          fill={COLORS.cpu.orange}
        />
        <rect
          x={index}
          y={GRAPH_HEIGHT - totalHeight}
          width="1"
          height={sample.red}
          fill={COLORS.cpu.red}
        />
      </g>
    );
  });
}

function SolidBars({ samples }) {
  return samples.map((height, index) => (
    <rect
      key={index}
      x={index}
      y={GRAPH_HEIGHT - height}
      width="1"
      height={height}
      fill={COLORS.memory}
    />
  ));
}

function MonitorGraph({ label, children }) {
  return (
    <div className="relative h-[20px] w-[40px] shrink-0 border border-[#4a4e53] bg-[#111315]">
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 40 20"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
        role="img"
        aria-label={label}
        title={label}
      >
        {children}
      </svg>
    </div>
  );
}

export default function SystemMonitor() {
  const [samples, setSamples] = useState(createSamples);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setSamples((current) => ({
        cpu: [...current.cpu.slice(1), createCpuSample()],
        ram: [...current.ram.slice(1), randomBetween(12, 16)],
        swap: [...current.swap.slice(1), randomBetween(0.5, 2.5)],
      }));
    }, 500);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div
      className="hidden xl:flex items-center gap-[2px] px-1 bg-[#2e3134] fixed left-1/2 top-0 -translate-x-1/2 h-[32px]"
      aria-label="System monitor"
    >
      <MonitorGraph label="CPU">
        <CpuBars samples={samples.cpu} />
      </MonitorGraph>
      <MonitorGraph label="RAM">
        <SolidBars samples={samples.ram} />
      </MonitorGraph>
      <MonitorGraph label="Swap">
        <SolidBars samples={samples.swap} />
      </MonitorGraph>
    </div>
  );
}
