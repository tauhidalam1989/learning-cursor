'use client';

import { useMemo, useState } from 'react';

interface OverviewAnalyticsChartsProps {
  services: any[];
  serviceCategories: any[];
  blogs: any[];
  careers: any[];
  applications: any[];
  newsletters: any[];
  products?: any[];
}

interface SliceDatum {
  label: string;
  value: number;
  color: string;
}

const PALETTE = [
  '#10b981', // emerald
  '#3b82f6', // blue
  '#a855f7', // purple
  '#f59e0b', // amber
  '#14b8a6', // teal
  '#ec4899', // pink
  '#6366f1', // indigo
  '#ef4444', // red
];

const STATUS_COLORS: Record<string, string> = {
  pending: '#f59e0b',
  review: '#94a3b8',
  shortlist: '#a855f7',
  interviewed: '#3b82f6',
  selected: '#10b981',
  offer: '#22c55e',
  reject: '#ef4444',
  PUBLISHED: '#10b981',
  SCHEDULED: '#f59e0b',
  DRAFT: '#64748b',
  Pending: '#f59e0b',
  Contacted: '#10b981',
  Reviewed: '#3b82f6',
  Archived: '#64748b',
};

function shortLabel(text: string, max = 16): string {
  if (!text) return 'Other';
  const cleaned = text
    .replace(/\bServices\b/gi, '')
    .replace(/\bDevelopment\b/gi, 'Dev')
    .replace(/\bDevelopement\b/gi, 'Dev')
    .trim();
  return cleaned.length > max ? `${cleaned.slice(0, max - 1)}…` : cleaned;
}

function getMonthKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

function getMonthLabel(date: Date): string {
  return date.toLocaleString(undefined, { month: 'short', year: '2-digit' });
}

function DonutChartCard({
  title,
  subtitle,
  data,
  centerLabel,
  headerRight,
}: {
  title: string;
  subtitle?: string;
  data: SliceDatum[];
  centerLabel: string;
  headerRight?: React.ReactNode;
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const nonZero = data.filter((d) => d.value > 0);
  const total = nonZero.reduce((sum, d) => sum + d.value, 0);

  const size = 200;
  const strokeWidth = 28;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const segments = useMemo(() => {
    let offset = 0;
    return nonZero.map((item) => {
      const fraction = total > 0 ? item.value / total : 0;
      const length = fraction * circumference;
      const seg = {
        ...item,
        fraction,
        percent: total > 0 ? Math.round(fraction * 1000) / 10 : 0,
        dashArray: `${Math.max(0, length - 2)} ${circumference}`,
        dashOffset: -offset,
      };
      offset += length;
      return seg;
    });
  }, [nonZero, total, circumference]);

  const activeItem = hoveredIdx !== null ? segments[hoveredIdx] : null;

  return (
    <div className="rounded-2xl border border-corematrix-border bg-corematrix-card p-6 shadow-xl flex flex-col justify-between">
      <div className="flex flex-wrap items-start justify-between gap-2 mb-5">
        <div>
          <h3 className="text-base font-bold text-corematrix-textPrimary tracking-tight">{title}</h3>
          {subtitle && <p className="text-xs text-corematrix-textMuted mt-0.5">{subtitle}</p>}
        </div>
        {headerRight}
      </div>

      {total === 0 ? (
        <div className="flex flex-1 items-center justify-center py-12 text-xs text-corematrix-textDim">
          No data available yet.
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row items-center gap-6 my-auto">
          <div className="relative shrink-0" style={{ width: size, height: size }}>
            <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full -rotate-90">
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth={strokeWidth}
              />
              {segments.map((seg, idx) => (
                <circle
                  key={`${seg.label}-${idx}`}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth={hoveredIdx === idx ? strokeWidth + 6 : strokeWidth}
                  strokeDasharray={seg.dashArray}
                  strokeDashoffset={seg.dashOffset}
                  strokeLinecap="butt"
                  className="transition-all duration-200 cursor-pointer"
                  style={{ opacity: hoveredIdx === null || hoveredIdx === idx ? 1 : 0.4 }}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                />
              ))}
            </svg>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-4">
              <span className="text-2xl font-extrabold font-display text-corematrix-textPrimary">
                {activeItem ? activeItem.value : total}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-corematrix-textMuted mt-0.5 truncate max-w-[110px]">
                {activeItem ? `${activeItem.label} (${activeItem.percent}%)` : centerLabel}
              </span>
            </div>
          </div>

          <div className="flex-1 w-full space-y-2 max-h-[210px] overflow-y-auto pr-1">
            {segments.map((seg, idx) => (
              <button
                key={`${seg.label}-legend-${idx}`}
                type="button"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`w-full flex items-center justify-between gap-3 rounded-lg px-2.5 py-1.5 text-left transition cursor-pointer ${
                  hoveredIdx === idx ? 'bg-corematrix-card2' : 'hover:bg-corematrix-card2/50'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: seg.color }}
                  />
                  <span className="text-xs text-corematrix-textSecondary truncate">{seg.label}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs font-bold text-corematrix-textPrimary font-mono">{seg.value}</span>
                  <span className="text-[10px] text-corematrix-textDim font-mono w-10 text-right">
                    {seg.percent}%
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function OverviewAnalyticsCharts({
  services,
  serviceCategories,
  blogs,
  careers,
  applications,
  newsletters,
  products = [],
}: OverviewAnalyticsChartsProps) {
  const [trendRange, setTrendRange] = useState<3 | 6 | 12>(6);
  const [activeSeries, setActiveSeries] = useState<Record<string, boolean>>({
    applications: true,
    services: true,
    blogs: true,
    newsletters: true,
  });
  const [hoveredMonthIdx, setHoveredMonthIdx] = useState<number | null>(null);
  const [hoveredBarIdx, setHoveredBarIdx] = useState<number | null>(null);
  const [comparisonMode, setComparisonMode] = useState<'services' | 'blogs' | 'leads'>('services');
  const [statusMode, setStatusMode] = useState<'applications' | 'blogs' | 'newsletters'>('applications');

  // 1. Top Full-Width Line Chart: Monthly Activity & Growth Trend
  const trendData = useMemo(() => {
    const months: Array<{ key: string; label: string; applications: number; services: number; blogs: number; newsletters: number }> = [];
    const now = new Date();
    for (let i = trendRange - 1; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      months.push({
        key: getMonthKey(d),
        label: getMonthLabel(d),
        applications: 0,
        services: 0,
        blogs: 0,
        newsletters: 0,
      });
    }
    const indexByKey = new Map(months.map((m, idx) => [m.key, idx]));

    const addCount = (items: any[], field: 'applications' | 'services' | 'blogs' | 'newsletters', dateKey = 'createdAt') => {
      items.forEach((item) => {
        const raw = item?.[dateKey] || item?.createdAt || item?.updatedAt;
        if (!raw) return;
        const dt = new Date(raw);
        if (Number.isNaN(dt.getTime())) return;
        const idx = indexByKey.get(getMonthKey(dt));
        if (idx !== undefined) months[idx][field] += 1;
      });
    };

    addCount(applications, 'applications', 'createdAt');
    addCount(services, 'services', 'createdAt');
    addCount(blogs, 'blogs', 'publishedAt');
    addCount(newsletters, 'newsletters', 'createdAt');

    return months;
  }, [trendRange, applications, services, blogs, newsletters]);

  const seriesMeta = [
    { key: 'applications' as const, label: 'Applications', color: '#10b981' },
    { key: 'services' as const, label: 'Services', color: '#3b82f6' },
    { key: 'blogs' as const, label: 'Blogs', color: '#f59e0b' },
    { key: 'newsletters' as const, label: 'Subscribers', color: '#a855f7' },
  ];

  const maxTrendVal = useMemo(() => {
    let max = 1;
    trendData.forEach((m) => {
      seriesMeta.forEach((s) => {
        if (activeSeries[s.key] && m[s.key] > max) max = m[s.key];
      });
    });
    return Math.ceil(max * 1.15);
  }, [trendData, activeSeries]);

  // 2. Category label lookup for Services
  const categoryLabelMap = useMemo(() => {
    const map = new Map<string, string>();
    serviceCategories.forEach((cat) => {
      if (cat?.filterKey) {
        map.set(cat.filterKey, cat.label_en || cat.filterKey);
      }
    });
    return map;
  }, [serviceCategories]);

  // Vertical Bar Chart: Services by Category
  const servicesByCategory = useMemo(() => {
    const counts = new Map<string, number>();
    services.forEach((s) => {
      const key = s?.category || 'uncategorized';
      counts.set(key, (counts.get(key) || 0) + 1);
    });
    return Array.from(counts.entries())
      .map(([key, count], idx) => {
        const pretty =
          categoryLabelMap.get(key) ||
          key
            .split('-')
            .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
            .join(' ');
        return {
          key,
          label: pretty,
          short: shortLabel(pretty, 14),
          value: count,
          color: PALETTE[idx % PALETTE.length],
        };
      })
      .sort((a, b) => b.value - a.value);
  }, [services, categoryLabelMap]);

  const maxBarVal = Math.max(1, ...servicesByCategory.map((d) => d.value));

  // 3. Content Breakdown Donut
  const contentBreakdown: SliceDatum[] = useMemo(
    () => [
      { label: 'Services', value: services.length, color: '#3b82f6' },
      { label: 'Applications', value: applications.length, color: '#10b981' },
      { label: 'Subscribers', value: newsletters.length, color: '#14b8a6' },
      { label: 'Blogs', value: blogs.length, color: '#f59e0b' },
      { label: 'Products', value: products.length, color: '#a855f7' },
      { label: 'Careers', value: careers.length, color: '#ec4899' },
    ],
    [services.length, applications.length, newsletters.length, blogs.length, products.length, careers.length]
  );

  // 4. Horizontal Comparison Bar Chart
  const comparisonData = useMemo(() => {
    if (comparisonMode === 'services') {
      return servicesByCategory.slice(0, 7).map((item) => ({
        label: item.label,
        value: item.value,
        color: item.color,
      }));
    }
    if (comparisonMode === 'blogs') {
      const counts = new Map<string, number>();
      blogs.forEach((b) => {
        const cat = (b?.category || 'other').toUpperCase();
        counts.set(cat, (counts.get(cat) || 0) + 1);
      });
      return Array.from(counts.entries())
        .map(([label, value], i) => ({ label, value, color: PALETTE[i % PALETTE.length] }))
        .sort((a, b) => b.value - a.value);
    }
    // Newsletter / leads by source or status
    const counts = new Map<string, number>();
    newsletters.forEach((n) => {
      const key = n?.status || 'Pending';
      counts.set(key, (counts.get(key) || 0) + 1);
    });
    return Array.from(counts.entries())
      .map(([label, value], i) => ({
        label,
        value,
        color: STATUS_COLORS[label] || PALETTE[i % PALETTE.length],
      }))
      .sort((a, b) => b.value - a.value);
  }, [comparisonMode, servicesByCategory, blogs, newsletters]);

  const maxComparisonVal = Math.max(1, ...comparisonData.map((d) => d.value));

  // 5. Status Breakdown Donut
  const statusData: SliceDatum[] = useMemo(() => {
    const items = statusMode === 'applications' ? applications : statusMode === 'blogs' ? blogs : newsletters;
    const counts = new Map<string, number>();
    items.forEach((item) => {
      const raw = item?.status || (statusMode === 'applications' ? 'pending' : statusMode === 'blogs' ? 'DRAFT' : 'Pending');
      counts.set(raw, (counts.get(raw) || 0) + 1);
    });
    return Array.from(counts.entries())
      .map(([key, value], idx) => ({
        label: key.charAt(0).toUpperCase() + key.slice(1).toLowerCase(),
        value,
        color: STATUS_COLORS[key] || PALETTE[idx % PALETTE.length],
      }))
      .sort((a, b) => b.value - a.value);
  }, [statusMode, applications, blogs, newsletters]);

  // SVG Line Chart geometry
  const svgW = 860;
  const svgH = 260;
  const padL = 44;
  const padR = 24;
  const padT = 20;
  const padB = 38;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const getX = (idx: number) =>
    trendData.length <= 1 ? padL + plotW / 2 : padL + (idx / (trendData.length - 1)) * plotW;
  const getY = (val: number) => padT + plotH - (val / maxTrendVal) * plotH;

  const yTicks = 4;

  return (
    <div className="space-y-6 mb-10">
      {/* Row 1: Full-Width Line Chart */}
      <div className="rounded-2xl border border-corematrix-border bg-corematrix-card p-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="text-lg font-bold text-corematrix-textPrimary tracking-tight">
              Platform Activity &amp; Growth Trend
            </h2>
            <p className="text-xs text-corematrix-textMuted mt-0.5">
              Dynamic monthly submissions &amp; content additions across the last {trendRange} months
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {/* Series Toggles */}
            <div className="flex flex-wrap items-center gap-1.5">
              {seriesMeta.map((s) => {
                const enabled = activeSeries[s.key];
                return (
                  <button
                    key={s.key}
                    type="button"
                    onClick={() =>
                      setActiveSeries((prev) => ({ ...prev, [s.key]: !prev[s.key] }))
                    }
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition cursor-pointer ${
                      enabled
                        ? 'border-corematrix-border2 bg-corematrix-card2 text-corematrix-textPrimary'
                        : 'border-corematrix-border bg-transparent text-corematrix-textDim opacity-50'
                    }`}
                  >
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
                    {s.label}
                  </button>
                );
              })}
            </div>
            {/* Range Switcher */}
            <div className="inline-flex rounded-lg border border-corematrix-border bg-corematrix-card2 p-0.5">
              {([3, 6, 12] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setTrendRange(r)}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                    trendRange === r
                      ? 'bg-corematrix-green700 text-white'
                      : 'text-corematrix-textMuted hover:text-white'
                  }`}
                >
                  {r}M
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="relative w-full overflow-x-auto">
          <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full min-w-[540px] h-auto">
            <defs>
              {seriesMeta.map((s) => (
                <linearGradient key={s.key} id={`grad-${s.key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={s.color} stopOpacity="0.22" />
                  <stop offset="100%" stopColor={s.color} stopOpacity="0" />
                </linearGradient>
              ))}
            </defs>

            {/* Horizontal grid lines */}
            {Array.from({ length: yTicks + 1 }).map((_, i) => {
              const value = Math.round((maxTrendVal / yTicks) * i);
              const y = getY(value);
              return (
                <g key={i}>
                  <line
                    x1={padL}
                    x2={svgW - padR}
                    y1={y}
                    y2={y}
                    stroke="rgba(255,255,255,0.06)"
                    strokeDasharray={i === 0 ? undefined : '4 4'}
                  />
                  <text
                    x={padL - 10}
                    y={y + 4}
                    textAnchor="end"
                    className="fill-corematrix-textDim text-[11px] font-mono"
                  >
                    {value}
                  </text>
                </g>
              );
            })}

            {/* Hover vertical guide */}
            {hoveredMonthIdx !== null && (
              <line
                x1={getX(hoveredMonthIdx)}
                x2={getX(hoveredMonthIdx)}
                y1={padT}
                y2={padT + plotH}
                stroke="rgba(16,185,129,0.35)"
                strokeWidth={1}
                strokeDasharray="3 3"
              />
            )}

            {/* Area & Line paths */}
            {seriesMeta.map((s) => {
              if (!activeSeries[s.key]) return null;
              const pts = trendData.map((m, idx) => `${getX(idx)},${getY(m[s.key])}`);
              const linePath = `M ${pts.join(' L ')}`;
              const areaPath = `${linePath} L ${getX(trendData.length - 1)},${padT + plotH} L ${getX(0)},${padT + plotH} Z`;
              return (
                <g key={s.key}>
                  <path d={areaPath} fill={`url(#grad-${s.key})`} />
                  <path
                    d={linePath}
                    fill="none"
                    stroke={s.color}
                    strokeWidth={2.5}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                  {trendData.map((m, idx) => (
                    <circle
                      key={`${s.key}-${m.key}`}
                      cx={getX(idx)}
                      cy={getY(m[s.key])}
                      r={hoveredMonthIdx === idx ? 5 : 3}
                      fill={hoveredMonthIdx === idx ? s.color : '#0b1710'}
                      stroke={s.color}
                      strokeWidth={2}
                      className="transition-all duration-150"
                    />
                  ))}
                </g>
              );
            })}

            {/* X-axis month labels & hover hit zones */}
            {trendData.map((m, idx) => {
              const x = getX(idx);
              const colWidth = trendData.length <= 1 ? plotW : plotW / (trendData.length - 1);
              return (
                <g key={m.key}>
                  <text
                    x={x}
                    y={svgH - 12}
                    textAnchor="middle"
                    className={`text-[11px] font-mono ${
                      hoveredMonthIdx === idx ? 'fill-corematrix-green400 font-bold' : 'fill-corematrix-textDim'
                    }`}
                  >
                    {m.label}
                  </text>
                  <rect
                    x={x - colWidth / 2}
                    y={padT}
                    width={colWidth}
                    height={plotH + padB}
                    fill="transparent"
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredMonthIdx(idx)}
                    onMouseLeave={() => setHoveredMonthIdx(null)}
                  />
                </g>
              );
            })}
          </svg>

          {/* Interactive Tooltip */}
          {hoveredMonthIdx !== null && trendData[hoveredMonthIdx] && (
            <div className="pointer-events-none absolute top-2 right-4 rounded-xl border border-corematrix-border2 bg-[#07120c]/95 px-3.5 py-2.5 shadow-2xl backdrop-blur-sm text-xs min-w-[165px]">
              <div className="font-bold text-corematrix-textPrimary mb-1.5 border-b border-corematrix-border pb-1">
                {trendData[hoveredMonthIdx].label}
              </div>
              <div className="space-y-1">
                {seriesMeta.map((s) =>
                  activeSeries[s.key] ? (
                    <div key={s.key} className="flex items-center justify-between gap-4">
                      <span className="inline-flex items-center gap-1.5 text-corematrix-textSecondary">
                        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
                        {s.label}
                      </span>
                      <span className="font-mono font-bold text-corematrix-textPrimary">
                        {trendData[hoveredMonthIdx][s.key]}
                      </span>
                    </div>
                  ) : null
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Row 2: Vertical Bar Chart (Left) + Content Breakdown Donut (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Services by Category (Vertical Bar Chart) */}
        <div className="rounded-2xl border border-corematrix-border bg-corematrix-card p-6 shadow-xl flex flex-col">
          <div className="mb-5">
            <h3 className="text-base font-bold text-corematrix-textPrimary tracking-tight">
              Services by Category
            </h3>
            <p className="text-xs text-corematrix-textMuted mt-0.5">
              Distribution of {services.length} dynamic service records across categories
            </p>
          </div>

          {servicesByCategory.length === 0 ? (
            <div className="flex flex-1 items-center justify-center py-12 text-xs text-corematrix-textDim">
              No services found.
            </div>
          ) : (
            <div className="relative flex-1 flex flex-col justify-end pt-6">
              {hoveredBarIdx !== null && servicesByCategory[hoveredBarIdx] && (
                <div className="pointer-events-none absolute top-0 right-0 rounded-lg border border-corematrix-border2 bg-[#07120c]/95 px-3 py-1.5 text-xs shadow-xl">
                  <span className="text-corematrix-textSecondary">{servicesByCategory[hoveredBarIdx].label}: </span>
                  <span className="font-bold font-mono text-corematrix-green400">
                    {servicesByCategory[hoveredBarIdx].value}
                  </span>
                </div>
              )}
              <div className="flex items-end justify-between gap-2 sm:gap-3 h-[190px] border-b border-corematrix-border pb-2 px-1">
                {servicesByCategory.map((bar, idx) => {
                  const pct = Math.max(8, (bar.value / maxBarVal) * 100);
                  const isHovered = hoveredBarIdx === idx;
                  return (
                    <div
                      key={bar.key}
                      className="flex-1 flex flex-col items-center justify-end h-full min-w-0 group cursor-pointer"
                      onMouseEnter={() => setHoveredBarIdx(idx)}
                      onMouseLeave={() => setHoveredBarIdx(null)}
                    >
                      <span className={`text-[11px] font-mono font-bold mb-1 transition ${isHovered ? 'text-white' : 'text-corematrix-textMuted'}`}>
                        {bar.value}
                      </span>
                      <div
                        className="w-full max-w-[44px] rounded-t-lg transition-all duration-300"
                        style={{
                          height: `${pct}%`,
                          backgroundColor: bar.color,
                          opacity: hoveredBarIdx === null || isHovered ? 1 : 0.45,
                        }}
                      />
                    </div>
                  );
                })}
              </div>
              <div className="flex items-start justify-between gap-2 sm:gap-3 pt-2 px-1">
                {servicesByCategory.map((bar) => (
                  <span
                    key={`${bar.key}-lbl`}
                    title={bar.label}
                    className="flex-1 text-center text-[10px] text-corematrix-textDim truncate"
                  >
                    {bar.short}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Content & Lead Breakdown (Donut / Pie Chart) */}
        <DonutChartCard
          title="Content & Lead Breakdown"
          subtitle="Live share across all CMS modules"
          data={contentBreakdown}
          centerLabel="Total Records"
        />
      </div>

      {/* Row 3: Horizontal Comparison Bar Chart (Left) + Status Donut (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Horizontal Comparison */}
        <div className="rounded-2xl border border-corematrix-border bg-corematrix-card p-6 shadow-xl flex flex-col">
          <div className="flex flex-wrap items-start justify-between gap-2 mb-5">
            <div>
              <h3 className="text-base font-bold text-corematrix-textPrimary tracking-tight">
                Category Comparison
              </h3>
              <p className="text-xs text-corematrix-textMuted mt-0.5">
                Side-by-side volume ranking
              </p>
            </div>
            <div className="inline-flex rounded-lg border border-corematrix-border bg-corematrix-card2 p-0.5">
              {([
                { key: 'services', label: 'Services' },
                { key: 'blogs', label: 'Blogs' },
                { key: 'leads', label: 'Leads' },
              ] as const).map((m) => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => setComparisonMode(m.key)}
                  className={`rounded-md px-2.5 py-1 text-[10px] font-semibold transition cursor-pointer ${
                    comparisonMode === m.key
                      ? 'bg-corematrix-green700 text-white'
                      : 'text-corematrix-textMuted hover:text-white'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {comparisonData.length === 0 ? (
            <div className="flex flex-1 items-center justify-center py-12 text-xs text-corematrix-textDim">
              No comparison records yet.
            </div>
          ) : (
            <div className="space-y-3 my-auto">
              {comparisonData.map((row) => {
                const widthPct = Math.max(4, (row.value / maxComparisonVal) * 100);
                return (
                  <div key={row.label} className="space-y-1">
                    <div className="flex items-center justify-between text-xs gap-3">
                      <span className="text-corematrix-textSecondary truncate">{row.label}</span>
                      <span className="font-mono font-bold text-corematrix-textPrimary shrink-0">
                        {row.value}
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-corematrix-card2 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${widthPct}%`, backgroundColor: row.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Status Distribution Donut */}
        <DonutChartCard
          title={
            statusMode === 'applications'
              ? 'Application Status'
              : statusMode === 'blogs'
                ? 'Blog Status'
                : 'Subscriber Status'
          }
          subtitle="Live workflow status distribution"
          data={statusData}
          centerLabel={statusMode === 'applications' ? 'Applicants' : statusMode === 'blogs' ? 'Articles' : 'Leads'}
          headerRight={
            <div className="inline-flex rounded-lg border border-corematrix-border bg-corematrix-card2 p-0.5">
              {([
                { key: 'applications', label: 'Apps' },
                { key: 'blogs', label: 'Blogs' },
                { key: 'newsletters', label: 'Leads' },
              ] as const).map((m) => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => setStatusMode(m.key)}
                  className={`rounded-md px-2.5 py-1 text-[10px] font-semibold transition cursor-pointer ${
                    statusMode === m.key
                      ? 'bg-corematrix-green700 text-white'
                      : 'text-corematrix-textMuted hover:text-white'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          }
        />
      </div>
    </div>
  );
}

export default OverviewAnalyticsCharts;
