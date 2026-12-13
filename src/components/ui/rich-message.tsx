import { ChevronRight, Download, ExternalLink, FileText, List as ListIcon, MapPin } from 'lucide-react';
import { useId, useState, type ReactNode } from 'react';
import { cn } from '../../lib/utils';

/**
 * Rich parts of a chat message: a map pin, a document, a pick-list, a card or a chart.
 * Each comes with plain text in the same message, so channels that can't show it still make sense.
 * Add a kind: write a component below, add it to `RichPart` and to the switch in `RichMessage`.
 */

export interface RichLocation { type: 'location'; lat: number; lng: number; name?: string; address?: string }
export interface RichDocument { type: 'document'; url: string; title: string; size?: number; pages?: number; mime?: string }
export interface RichListItem { id: string; title: string; description?: string }
export interface RichList { type: 'list'; title?: string; button?: string; items: RichListItem[] }
export interface RichCardButton { id: string; label: string; url?: string; variant?: 'primary' | 'secondary' | 'danger' }
export interface RichCard {
  type: 'card';
  title: string;
  subtitle?: string;
  image?: string;
  lines?: { label: string; value: string }[];
  buttons?: RichCardButton[];
  /** Small text at the bottom: "Expires in 30 minutes". */
  footer?: string;
}
export interface RichChartSeries { name: string; values: number[] }
export interface RichChart {
  type: 'chart';
  kind: 'bar' | 'line';
  title?: string;
  labels: string[];
  series: RichChartSeries[];
  /** How to show values: money uses `currency` (ISO code). */
  format?: 'money' | 'number';
  currency?: string;
}

export type RichPart = RichLocation | RichDocument | RichList | RichCard | RichChart;

/** A list row or card button was tapped: send `id` back as the reply, show `label`. */
export type RichAction = (id: string, label: string) => void;

const frame = 'w-full overflow-hidden rounded-xl border border-border bg-card text-card-foreground';

/* -------------------------------------------------------------- location */

/** OpenStreetMap: no key, no tracking script; the embed is an iframe. */
export function MessageLocation({ lat, lng, name, address, className }: Omit<RichLocation, 'type'> & { className?: string }) {
  const d = 0.004;
  const embed = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - d},${lat - d},${lng + d},${lat + d}&layer=mapnik&marker=${lat},${lng}`;
  const open = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=17/${lat}/${lng}`;

  return (
    <div className={cn(frame, className)}>
      <iframe title={name ? `Map: ${name}` : 'Map'} src={embed} loading="lazy" className="block h-40 w-full border-0 bg-muted" referrerPolicy="no-referrer" />
      <a href={open} target="_blank" rel="noreferrer" className="flex items-start gap-2 px-3 py-2.5 hover:bg-muted/60">
        <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium">{name ?? 'Location'}</span>
          {address && <span className="block truncate text-xs text-muted-foreground">{address}</span>}
        </span>
        <ExternalLink className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" aria-label="Open in maps" />
      </a>
    </div>
  );
}

/* -------------------------------------------------------------- document */

export function formatBytes(bytes?: number): string | null {
  if (!bytes) return null;
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export function MessageDocument({ url, title, size, pages, mime, className }: Omit<RichDocument, 'type'> & { className?: string }) {
  const kind = mime?.includes('pdf') || /\.pdf($|\?)/i.test(url) ? 'PDF' : (mime?.split('/')[1]?.toUpperCase() ?? 'File');
  const meta = [kind, pages ? `${pages} page${pages === 1 ? '' : 's'}` : null, formatBytes(size)].filter(Boolean).join(' · ');

  return (
    <a href={url} target="_blank" rel="noreferrer" className={cn(frame, 'flex items-center gap-3 p-3 hover:bg-muted/60', className)}>
      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-destructive/10 text-destructive">
        <FileText className="size-5" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium">{title}</span>
        <span className="block text-xs text-muted-foreground">{meta}</span>
      </span>
      <Download className="size-4 shrink-0 text-muted-foreground" aria-label="Open" />
    </a>
  );
}

/* ------------------------------------------------------------------ list */

/** A pick-list (WhatsApp's list message). Collapsed behind a button, like on WhatsApp. */
export function MessageList({ title, button = 'Choose', items, onAction, disabled, className }: Omit<RichList, 'type'> & { onAction?: RichAction; disabled?: boolean; className?: string }) {
  const [open, setOpen] = useState(items.length <= 4);
  const id = useId();

  return (
    <div className={cn(frame, className)}>
      {title && <p className="border-b border-border px-3 py-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">{title}</p>}
      {!open ? (
        <button type="button" onClick={() => setOpen(true)} aria-controls={id} className="flex w-full items-center justify-center gap-2 px-3 py-2.5 text-sm font-medium text-primary hover:bg-muted/60">
          <ListIcon className="size-4" aria-hidden="true" /> {button} <span className="text-muted-foreground">({items.length})</span>
        </button>
      ) : (
        <ul id={id} className="divide-y divide-border">
          {items.map((it) => (
            <li key={it.id}>
              <button
                type="button"
                disabled={disabled || !onAction}
                onClick={() => onAction?.(it.id, it.title)}
                className="flex w-full items-center gap-2 px-3 py-2.5 text-left hover:bg-muted/60 disabled:pointer-events-none"
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm">{it.title}</span>
                  {it.description && <span className="block truncate text-xs text-muted-foreground">{it.description}</span>}
                </span>
                {onAction && <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ card */

const buttonStyles: Record<NonNullable<RichCardButton['variant']>, string> = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
  secondary: 'border border-border bg-background hover:bg-muted',
  danger: 'border border-destructive/40 bg-background text-destructive hover:bg-destructive/10',
};

/** A product, a task, a payment request: picture, title, label/value lines and buttons. */
export function MessageCard({ title, subtitle, image, lines, buttons, footer, onAction, disabled, className }: Omit<RichCard, 'type'> & { onAction?: RichAction; disabled?: boolean; className?: string }) {
  return (
    <div className={cn(frame, className)}>
      {image && <img src={image} alt="" loading="lazy" className="block max-h-48 w-full object-cover" />}
      <div className="space-y-2 p-3">
        <div>
          <p className="text-sm font-semibold">{title}</p>
          {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
        </div>
        {lines && lines.length > 0 && (
          <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
            {lines.map((l) => (
              <div key={l.label} className="contents">
                <dt className="text-muted-foreground">{l.label}</dt>
                <dd className="text-right font-medium [font-variant-numeric:tabular-nums]">{l.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {buttons && buttons.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {buttons.map((b) =>
              b.url ? (
                <a key={b.id} href={b.url} target="_blank" rel="noreferrer" className={cn('inline-flex min-h-9 flex-1 items-center justify-center gap-1 rounded-full px-4 text-sm font-medium', buttonStyles[b.variant ?? 'secondary'])}>
                  {b.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              ) : (
                <button
                  key={b.id}
                  type="button"
                  disabled={disabled || !onAction}
                  onClick={() => onAction?.(b.id, b.label)}
                  className={cn('min-h-9 flex-1 rounded-full px-4 text-sm font-medium disabled:opacity-50', buttonStyles[b.variant ?? 'secondary'])}
                >
                  {b.label}
                </button>
              ),
            )}
          </div>
        )}
        {footer && <p className="text-[11px] text-muted-foreground">{footer}</p>}
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- chart */

const seriesColors = ['fill-primary stroke-primary', 'fill-chart-4 stroke-chart-4', 'fill-chart-2 stroke-chart-2', 'fill-chart-5 stroke-chart-5'];
const dotColors = ['bg-primary', 'bg-chart-4', 'bg-chart-2', 'bg-chart-5'];

export function formatValue(v: number, format: RichChart['format'] = 'number', currency?: string, compact = false): string {
  const opts: Intl.NumberFormatOptions = compact ? { notation: 'compact', maximumFractionDigits: 1 } : { maximumFractionDigits: 2 };
  if (format === 'money' && currency) {
    try {
      return new Intl.NumberFormat(undefined, { ...opts, style: 'currency', currency, currencyDisplay: 'narrowSymbol' }).format(v);
    } catch {
      /* unknown currency code: plain number */
    }
  }
  return new Intl.NumberFormat(undefined, opts).format(v);
}

/** Small bar or line chart in plain SVG: no chart library, scales to the bubble. */
export function MessageChart({ kind, title, labels, series, format, currency, className }: Omit<RichChart, 'type'> & { className?: string }) {
  const W = 300;
  const H = 150;
  const pad = { l: 40, r: 8, t: 8, b: 22 };
  const all = series.flatMap((s) => s.values);
  const max = Math.max(1, ...all);
  const min = Math.min(0, ...all);
  const y = (v: number) => pad.t + (H - pad.t - pad.b) * (1 - (v - min) / (max - min));
  const band = (W - pad.l - pad.r) / Math.max(1, labels.length);
  const ticks = [min, (min + max) / 2, max];
  const every = Math.ceil(labels.length / 6); // at most ~6 x labels
  const [focus, setFocus] = useState<number | null>(null);

  return (
    <figure className={cn(frame, 'p-3', className)}>
      {title && <figcaption className="mb-2 text-sm font-medium">{title}</figcaption>}
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={title ?? 'Chart'} onMouseLeave={() => setFocus(null)}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} className="stroke-border" strokeWidth={1} />
            <text x={pad.l - 4} y={y(t) + 3} textAnchor="end" className="fill-muted-foreground text-[9px]">{formatValue(t, format, currency, true)}</text>
          </g>
        ))}
        {labels.map((l, i) =>
          i % every === 0 ? (
            <text key={l + i} x={pad.l + band * (i + 0.5)} y={H - 6} textAnchor="middle" className="fill-muted-foreground text-[9px]">{l}</text>
          ) : null,
        )}
        {kind === 'bar'
          ? series.map((s, si) => {
              const w = (band * 0.7) / series.length;
              return s.values.map((v, i) => (
                <rect
                  key={`${si}-${i}`}
                  x={pad.l + band * i + band * 0.15 + w * si}
                  y={Math.min(y(v), y(0))}
                  width={Math.max(1, w - 1)}
                  height={Math.max(1, Math.abs(y(0) - y(v)))}
                  rx={2}
                  className={cn(seriesColors[si % seriesColors.length], 'stroke-0', focus !== null && focus !== i && 'opacity-40')}
                  onMouseEnter={() => setFocus(i)}
                />
              ));
            })
          : series.map((s, si) => (
              <g key={s.name}>
                <polyline
                  fill="none"
                  strokeWidth={2}
                  strokeLinejoin="round"
                  className={seriesColors[si % seriesColors.length].split(' ')[1]}
                  points={s.values.map((v, i) => `${pad.l + band * (i + 0.5)},${y(v)}`).join(' ')}
                />
                {s.values.map((v, i) => (
                  <circle key={i} cx={pad.l + band * (i + 0.5)} cy={y(v)} r={focus === i ? 3.5 : 2} className={seriesColors[si % seriesColors.length]} onMouseEnter={() => setFocus(i)} />
                ))}
              </g>
            ))}
        {/* invisible hover bands so touch and mouse both pick a column */}
        {labels.map((_, i) => (
          <rect key={`hit-${i}`} x={pad.l + band * i} y={pad.t} width={band} height={H - pad.t - pad.b} fill="transparent" onMouseEnter={() => setFocus(i)} onClick={() => setFocus(i)} />
        ))}
      </svg>
      <div className="mt-2 flex min-h-5 flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
        {focus !== null ? (
          <span className="text-foreground">
            <strong>{labels[focus]}</strong>: {series.map((s) => `${series.length > 1 ? s.name + ' ' : ''}${formatValue(s.values[focus] ?? 0, format, currency)}`).join(' · ')}
          </span>
        ) : series.length === 1 ? (
          <span>Tap a {kind === 'bar' ? 'bar' : 'point'} to see its value</span>
        ) : (
          series.map((s, si) => (
            <span key={s.name} className="inline-flex items-center gap-1.5">
              <span className={cn('size-2 rounded-full', dotColors[si % dotColors.length])} /> {s.name}
            </span>
          ))
        )}
      </div>
    </figure>
  );
}

/* ---------------------------------------------------------------- switch */

export interface RichMessageProps {
  part: RichPart;
  onAction?: RichAction;
  /** e.g. once a button has been used. */
  disabled?: boolean;
  className?: string;
}

/** Renders any rich part; unknown kinds render nothing (the message's text still shows). */
export function RichMessage({ part, onAction, disabled, className }: RichMessageProps): ReactNode {
  switch (part.type) {
    case 'location':
      return <MessageLocation {...part} className={className} />;
    case 'document':
      return <MessageDocument {...part} className={className} />;
    case 'list':
      return <MessageList {...part} onAction={onAction} disabled={disabled} className={className} />;
    case 'card':
      return <MessageCard {...part} onAction={onAction} disabled={disabled} className={className} />;
    case 'chart':
      return <MessageChart {...part} className={className} />;
    default:
      return null;
  }
}
