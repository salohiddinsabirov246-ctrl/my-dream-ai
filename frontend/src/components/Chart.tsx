
import { useId } from "react";
import { cn } from "@/lib/utils";

export interface ChartPoint {
  label: string;
  value: number;
}

interface ChartProps {
  data: ChartPoint[];
  variant?: "line" | "bar";
  suffix?: string;
  className?: string;
  emptyText?: string;
}

const W = 700;
const H = 240;
const PAD = { left: 38, right: 18, top: 18, bottom: 32 };

export function Chart({ data, variant = "line", suffix = "", className, emptyText = "Ma'lumot yo'q" }: ChartProps) {
  const gradientId = useId().replace(/:/g, "");
  const maxValue = Math.max(1, ...data.map((d) => d.value));
  const scaleMax = Math.ceil(maxValue / 20) * 20;
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;
  const stepX = data.length > 1 ? innerW / (data.length - 1) : 0;
  const y = (value: number) => PAD.top + innerH - (value / scaleMax) * innerH;

  if (data.length === 0) {
    return (
      <div className={cn("flex h-48 items-center justify-center rounded-2xl bg-slate-50 text-sm text-slate-400", className)}>
        {emptyText}
      </div>
    );
  }

  const points = data.map((point, i) => ({
    x: variant === "line" ? PAD.left + i * stepX : PAD.left + (i + 0.5) * (innerW / data.length),
    y: y(point.value),
  }));
  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${PAD.top + innerH} L ${points[0].x.toFixed(1)} ${PAD.top + innerH} Z`;
  const barW = Math.min(48, (innerW / data.length) * 0.62);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={cn("w-full", className)} role="img" aria-label="Natijalar grafigi">
      <defs>
        <linearGradient id={`chart-line-${gradientId}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3b66f5" />
          <stop offset="55%" stopColor="#4f46e5" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
        <linearGradient id={`chart-area-${gradientId}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6366f1" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
        </linearGradient>
      </defs>

      {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
        const gy = PAD.top + innerH * (1 - ratio);
        return (
          <g key={ratio}>
            <line x1={PAD.left} x2={W - PAD.right} y1={gy} y2={gy} stroke="#e2e8f0" strokeDasharray={ratio === 0 ? undefined : "4 5"} strokeWidth="1" />
            <text x={PAD.left - 8} y={gy + 4} textAnchor="end" fontSize="10" fill="#94a3b8">
              {Math.round(scaleMax * ratio)}
            </text>
          </g>
        );
      })}

      {variant === "line" ? (
        <>
          <path d={areaPath} fill={`url(#chart-area-${gradientId})`} />
          <path d={linePath} fill="none" stroke={`url(#chart-line-${gradientId})`} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
          {points.map((p, i) => (
            <g key={data[i].label}>
              <circle cx={p.x} cy={p.y} r="6" fill="#fff" stroke="#4f46e5" strokeWidth="3" />
              <text x={p.x} y={p.y - 13} textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">
                {data[i].value}{suffix}
              </text>
            </g>
          ))}
        </>
      ) : (
        points.map((p, i) => (
          <g key={data[i].label}>
            <rect
              x={p.x - barW / 2}
              y={p.y}
              width={barW}
              height={Math.max(2, PAD.top + innerH - p.y)}
              rx="8"
              fill={`url(#chart-line-${gradientId})`}
            />
            <text x={p.x} y={p.y - 7} textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">
              {data[i].value}{suffix}
            </text>
          </g>
        ))
      )}

      {data.map((point, i) => (
        <text
          key={`label-${point.label}`}
          x={variant === "line" ? PAD.left + i * stepX : PAD.left + (i + 0.5) * (innerW / data.length)}
          y={H - 10}
          textAnchor="middle"
          fontSize="11"
          fill="#64748b"
        >
          {point.label}
        </text>
      ))}
    </svg>
  );
}
