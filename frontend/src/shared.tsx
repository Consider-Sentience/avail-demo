import { useState, useRef, useEffect, type ReactNode } from 'react';
import { MODELS } from './models';

export const wdth = { fontVariationSettings: '"wdth" 100' } as const;

export const EDGE_FUNCTION_URL = (import.meta.env.VITE_SUPABASE_EDGE_FUNCTION_URL as string) ?? '';
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string;
// v2: the tracker function lives next to run-demo, so no new env var is needed
export const TRACKER_URL = EDGE_FUNCTION_URL.replace(/run-demo\/?$/, 'tracker');

export const ORGS = [
  'Animal Equality',
  'Balanced',
  'Compassion in World Farming',
  'Farm Sanctuary',
  'Faunalytics',
  'The Humane League',
  'Humane Society International',
  'Mercy for Animals',
  'PETA',
  'Vegan Outreach',
  'World Animal Protection',
];

// The backend keys orgs by exact name. The dropdown shows "Mercy for Animals";
// the backend expects "Mercy For Animals". Always send the API name.
export function apiOrgName(display: string): string {
  return display === 'Mercy for Animals' ? 'Mercy For Animals' : display;
}

// Status colors from the CS Solutions Design System (status/pass, status/fail)
export const STATUS = {
  pass: '#7a9e7e',
  fail: '#a85c4a',
  neutral: 'rgba(74,78,85,0.55)',
} as const;

// hollow = outlined ring in the same color (used for "cited some of the time")
export function Dot({ color, size = 7, hollow = false }: { color: string; size?: number; hollow?: boolean }) {
  return (
    <span
      className="inline-block shrink-0 rounded-full box-border"
      style={hollow
        ? { width: size, height: size, border: `1.5px solid ${color}`, backgroundColor: 'transparent' }
        : { width: size, height: size, backgroundColor: color }}
      aria-hidden="true"
    />
  );
}

// ---------- Dropdown (default / focus / hover states from Figma) ----------

export function Dropdown({
  value,
  options,
  onSelect,
}: {
  value: string;
  options: string[];
  onSelect: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div className="flex flex-col gap-[2px] items-start relative w-full" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`bg-white border border-solid flex h-[45px] items-center justify-between px-4 py-3 rounded w-full ${
          open ? 'border-rust' : 'border-[rgba(74,78,85,0.55)]'
        }`}
      >
        <p
          className="flex-1 font-normal text-ink text-[15px] text-ellipsis text-left overflow-hidden whitespace-nowrap"
          style={wdth}
        >
          {value}
        </p>
        <div className={`shrink-0 size-4 flex items-center justify-center ${open ? '-scale-y-100' : ''}`}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M4 6l4 4 4-4" stroke="#4A4E55" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </button>
      {open && (
        <div className="flex flex-col items-start overflow-hidden rounded relative shrink-0 w-full drop-shadow-[0px_0px_12px_rgba(0,0,0,0.2)] z-20">
          {options.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => {
                onSelect(opt);
                setOpen(false);
              }}
              className="bg-white hover:bg-cloud flex flex-col min-h-[52px] items-start justify-center px-3 py-2 w-full text-left"
            >
              <p className="font-normal text-[15px] text-black" style={wdth}>
                {opt}
              </p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------- Type tokens (see AVAIL_TYPE_SCALE.md) ----------

// Field labels and table headers: 14 / medium / rust / caps (Figma 1:561)
export const labelCls = 'font-medium text-rust text-[14px] tracking-[0.28px] uppercase';
// Section titles: 28 (20 mobile) regular; accent words medium + rust (Figma 1:263)
export const sectionTitleCls =
  'text-[20px] md:text-[28px] tracking-[0.4px] md:tracking-[0.56px] uppercase text-cloud font-normal';
// Section body copy: design system body/large, 17 regular, 1.6 line height
export const bodyCls = 'text-cloud text-[16px] md:text-[17px] leading-[1.6] font-normal';
// Bordered surfaces: cloud fill + rust border, like the input panel
export const sectionCls = 'flex flex-col gap-6 items-start px-[24px] md:px-[128px] xl:px-[256px] py-12 w-full';

export const surface = 'bg-cloud border border-rust rounded-lg';

// ---------- Pill toggle ----------
// "primary": top-level mode switch. "secondary": sub-options inside a form (smaller, so the hierarchy reads).

export function Segmented<T extends string>({
  value,
  options,
  onChange,
  size = 'primary',
  onDark = false,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
  size?: 'primary' | 'secondary';
  onDark?: boolean; // for use on the navy page background (orange primary, light secondary)
}) {
  const sm = size === 'secondary';
  const border = onDark ? (sm ? 'border-cloud/40' : 'border-rust') : sm ? 'border-slate/45' : 'border-ink/55';
  const active = onDark
    ? sm ? 'bg-cloud text-ink font-medium' : 'bg-rust text-white font-medium'
    : `${sm ? 'bg-slate' : 'bg-ink'} text-white font-medium`;
  const inactive = `${onDark ? 'text-cloud' : 'text-ink'} font-normal`;
  return (
    <div className={`border ${border} rounded-full inline-flex items-center ${sm ? 'p-[4px]' : 'p-[6px]'}`}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={`rounded-full uppercase whitespace-nowrap transition-colors ${
            sm ? 'px-[10px] py-[6px] text-[11px]' : 'px-3 py-[10px] text-[12px]'
          } ${value === o.value ? active : inactive}`}
          style={wdth}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

// Folder-style tabs for switching between views of the same thing (e.g. Report / Manage tracking).
// Built for the navy page: the active tab is a cloud-gray tab with orange caps that opens into the slate baseline.
export function Tabs<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  function onKey(e: React.KeyboardEvent, i: number) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = options[(i + (e.key === 'ArrowRight' ? 1 : options.length - 1)) % options.length];
    onChange(next.value);
    (e.currentTarget.parentElement?.querySelector(`[data-tab="${next.value}"]`) as HTMLElement | null)?.focus();
  }
  return (
    <div role="tablist" className="flex items-end w-full border-b border-slate">
      {options.map((o, i) => {
        const on = value === o.value;
        return (
          <button
            key={o.value}
            type="button"
            role="tab"
            data-tab={o.value}
            aria-selected={on}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(o.value)}
            onKeyDown={(e) => onKey(e, i)}
            className={`relative -mb-px ${i > 0 ? '-ml-px' : ''} rounded-t-lg border border-b-0 border-slate px-4 py-2 md:px-5 md:py-[10px] text-[12px] md:text-[14px] tracking-[0.24px] md:tracking-[0.28px] uppercase whitespace-nowrap transition-colors cursor-pointer ${
              on ? 'z-10 bg-cloud text-rust font-medium' : 'bg-cloud/5 text-cloud font-normal hover:bg-cloud/10'
            }`}
            style={wdth}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

// ---------- Buttons ----------

export const primaryBtn = (disabled: boolean) =>
  `rounded-full px-[14px] py-[10px] md:px-4 md:py-3 text-[14px] md:text-[16px] tracking-[0.28px] md:tracking-[0.32px] uppercase transition-colors ${
    disabled ? 'bg-slate/40 text-white cursor-default' : 'bg-rust text-cloud cursor-pointer hover:bg-ink'
  }`;

export const secondaryBtn =
  'whitespace-nowrap bg-cloud border border-slate rounded-full px-[14px] py-[10px] md:px-4 md:py-3 text-[14px] md:text-[16px] uppercase tracking-[0.28px] md:tracking-[0.32px] text-ink hover:bg-slate hover:text-cloud transition-colors cursor-pointer';

// Small pill button (same scale as the secondary toggle) for in-form actions like "upload csv"
export const smallBtn =
  'group inline-flex items-center gap-2 whitespace-nowrap bg-cloud border border-slate rounded-full px-3 py-[7px] text-[11px] uppercase tracking-[0.22px] text-ink hover:bg-slate hover:text-cloud transition-colors cursor-pointer';

export function FieldLabel({ children }: { children: ReactNode }) {
  return (
    <p className={labelCls} style={wdth}>
      {children}
    </p>
  );
}

// ---------- Header / wordmark / footer (exact ports from Figma) ----------

export function SiteHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-ink flex flex-col gap-[8px] items-start justify-center p-[16px] z-10">
      <a href="https://considersentience.ai" className="block h-[32px] w-[199px]">
        <img src="/logo.svg" alt="Consider Sentience" className="h-[32px] w-[199px] object-cover" />
      </a>
      <a href="https://considersentience.ai" className="group relative block h-[21px]">
        <div className="group-hover:hidden [word-break:break-word] content-stretch flex gap-[5px] items-center justify-center leading-[0] relative text-cloud text-center w-[127px] whitespace-nowrap">
          <div className="capitalize flex flex-col font-['Nunito'] font-extralight justify-center relative shrink-0 text-[20px]">
            <p className="leading-none">[</p>
          </div>
          <div className="flex flex-col font-normal justify-center relative shrink-0 text-[14px]" style={wdth}>
            <p className="leading-[1.5]">return to site</p>
          </div>
          <div className="capitalize flex flex-col font-['Nunito'] font-extralight justify-center relative shrink-0 text-[20px]">
            <p className="leading-none">]</p>
          </div>
        </div>
        <div className="hidden group-hover:flex gap-[5px] items-center justify-center relative absolute top-0 left-0">
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex h-full items-center justify-end relative shrink-0 w-[8px]">
              <div className="relative shrink-0 size-[4px] rounded-full bg-[rgba(201,124,46,0.7)]" />
            </div>
          </div>
          <div className="[word-break:break-word] capitalize flex flex-col font-['Nunito'] font-light justify-center leading-[0] relative shrink-0 text-[20px] text-[rgba(201,124,46,0.7)] text-center whitespace-nowrap">
            <p className="leading-none">[</p>
          </div>
          <div className="[word-break:break-word] flex flex-col font-['Source_Serif_4'] font-medium italic justify-center leading-[0] relative shrink-0 text-cloud text-[14px] text-center whitespace-nowrap">
            <p className="leading-[1.5]">return to site</p>
          </div>
          <div className="[word-break:break-word] capitalize flex flex-col font-['Nunito'] font-light justify-center leading-[0] relative shrink-0 text-[20px] text-[rgba(201,124,46,0.7)] text-center whitespace-nowrap">
            <p className="leading-none">]</p>
          </div>
          <div className="flex flex-row items-center self-stretch">
            <div className="content-stretch flex h-full items-center relative shrink-0">
              <div className="content-stretch flex h-full items-center relative shrink-0">
                <div className="relative shrink-0 size-[6px] rounded-full bg-[rgba(201,124,46,0.7)]" />
              </div>
            </div>
          </div>
        </div>
      </a>
    </header>
  );
}

export function Wordmark() {
  return (
    <div className="flex flex-col gap-4 items-center">
      <div className="flex flex-col gap-1 items-center">
        <a href="/" className="flex items-center justify-center">
          <span className="font-semibold text-cloud text-[17px] tracking-[0.34px] md:text-[24px] md:tracking-[0.48px] uppercase" style={wdth}>
            AVAIL
          </span>
        </a>
        <p className="font-medium text-cloud text-[11.33px] tracking-[0.23px] md:text-[16px] md:tracking-[0.32px] uppercase" style={wdth}>
          animal visibility ai landscape
        </p>
      </div>
      <div className="flex gap-[6px] items-center">
        <span className="font-['Nunito'] text-rust text-[20px] tracking-[-0.4px]">[</span>
        <span className="font-['Source_Serif_4'] italic font-medium text-white/70 text-[14px] tracking-[-0.28px]">
          a project from
        </span>
        <a href="https://considersentience.ai" className="block h-[20px] w-[124px]">
          <img src="/logo.svg" alt="Consider Sentience" className="h-[20px] w-[124px] object-cover" />
        </a>
        <span className="font-['Nunito'] text-rust text-[20px] tracking-[-0.4px]">]</span>
      </div>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-[rgba(27,36,48,0.15)] flex items-center justify-center p-6 w-full">
      <p className="text-cloud text-[14px] text-center" style={wdth}>
        Copyright © 2026 Consider Sentience - All Rights Reserved.
      </p>
    </footer>
  );
}

// ---------- Cards, accordion, tables (AVAIL style: cloud + rust borders, caps labels) ----------

// Stat card
// Finding stat line (finding cards and chart titles): 18 / 16 medium rust. See AVAIL_TYPE_SCALE.md.
export const findingCls = 'font-medium leading-[1.3] text-rust text-[16px] md:text-[18px] tracking-[0.32px] md:tracking-[0.36px] uppercase';
// Body text inside finding cards and the chart: 14 / 13.
export const findingBodyCls = 'font-normal leading-[1.6] text-ink text-[13px] md:text-[14px]';

export function FindingCard({ context, stat, label }: { context: string; stat: string; label: string }) {
  return (
    <div className={`${surface} flex flex-col gap-2 p-6 w-full`}>
      <p className={findingBodyCls} style={wdth}>{context}</p>
      <p className={findingCls} style={wdth}>{stat}</p>
      <p className={findingBodyCls} style={wdth}>{label}</p>
    </div>
  );
}

// Accordion +/- mark: both strokes share one length and thickness
function AccordionIcon({ open }: { open: boolean }) {
  return (
    <svg className="shrink-0 text-rust" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2 8H14" stroke="currentColor" strokeWidth="1.5" />
      {!open && <path d="M8 2V14" stroke="currentColor" strokeWidth="1.5" />}
    </svg>
  );
}

// Accordion row
export function AccordionRow({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`${surface} flex flex-col w-full`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex items-center justify-between gap-4 px-4 md:px-6 py-4 w-full text-left"
      >
        <span className="font-normal text-ink text-[15px] md:text-[16px]" style={wdth}>
          {title}
        </span>
        <AccordionIcon open={open} />
      </button>
      {open && (
        <div className="border-t border-rust/40 px-4 md:px-6 py-4 flex flex-col gap-3 text-slate text-[14px] leading-[1.6] font-normal" style={wdth}>
          {children}
        </div>
      )}
    </div>
  );
}

// Models table. One shared grid template keeps header and rows aligned.
const MODELS_GRID = 'md:grid md:grid-cols-[1.1fr_1.1fr_1fr_2fr] md:gap-x-8';

export function ModelsTable() {
  return (
    <div className={`${surface} overflow-hidden w-full`}>
      <div className={`hidden ${MODELS_GRID} px-6 py-3 border-b border-rust`}>
        {['Assistant', 'Exact model ID', 'Served by', 'How it finds sources'].map((h) => (
          <p key={h} className={labelCls} style={wdth}>{h}</p>
        ))}
      </div>
      <div className="divide-y divide-rust/40">
        {MODELS.map((m) => (
          <div key={m.key} className={`flex flex-col gap-1 px-4 md:px-6 py-4 ${MODELS_GRID} md:items-start`}>
            <p className="font-normal leading-[1.6] text-ink text-[15px]" style={wdth}>{m.name}</p>
            <p className="font-normal leading-[1.6] text-slate text-[14px] break-all" style={wdth}>{m.modelId}</p>
            <p className="font-normal leading-[1.6] text-slate text-[14px]" style={wdth}>{m.provider}</p>
            <p className="font-normal leading-[1.6] text-slate text-[14px]" style={wdth}>{m.how}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
