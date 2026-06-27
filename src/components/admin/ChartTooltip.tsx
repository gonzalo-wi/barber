interface TooltipPayloadItem {
  name?: string;
  value?: number | string;
  color?: string;
  payload?: Record<string, unknown>;
}

interface Props {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
  formatter?: (v: number) => string;
  labelFormatter?: (l: string) => string;
}

export function ChartTooltip({ active, payload, label, formatter, labelFormatter }: Props) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border border-white/10 bg-[#14141C]/95 backdrop-blur-md px-3.5 py-2.5 shadow-2xl">
      {label != null && (
        <div className="text-[10px] uppercase tracking-[0.12em] text-[var(--color-muted)] mb-1.5">
          {labelFormatter ? labelFormatter(label) : label}
        </div>
      )}
      {payload.map((p, i) => {
        const color = p.color ?? (p.payload?.color as string) ?? 'var(--color-gold)';
        const val = typeof p.value === 'number' ? p.value : Number(p.value);
        return (
          <div key={i} className="flex items-center gap-2.5 text-sm">
            <span className="w-2 h-2 rounded-full shrink-0" style={{ background: color }} />
            {p.name && <span className="text-[var(--color-muted)]">{p.name}</span>}
            <span className="font-semibold ml-auto tabular-nums">
              {formatter ? formatter(val) : val.toLocaleString('es-AR')}
            </span>
          </div>
        );
      })}
    </div>
  );
}
