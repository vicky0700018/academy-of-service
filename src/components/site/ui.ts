export const container = "mx-auto w-full max-w-7xl px-5 sm:px-8";
const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] transition duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold cursor-pointer";
export const btnGold = `${btnBase} bg-gold text-navy hover:bg-gold-soft hover:shadow-elegant`;
export const btnOutlineLight = `${btnBase} border border-gold/70 text-offwhite hover:bg-gold hover:text-navy`;
export const btnNavy = `${btnBase} bg-navy text-offwhite hover:bg-royal hover:shadow-elegant`;
export const btnOutlineNavy = `${btnBase} border border-navy/40 text-navy hover:bg-navy hover:text-offwhite`;
export const inputCls =
  "w-full rounded-sm border border-input bg-card px-3.5 py-2.5 text-base text-foreground placeholder:text-muted-foreground/70 transition focus:border-gold focus:outline-hidden focus:ring-2 focus:ring-gold/30";
export const labelCls = "mb-1.5 block text-sm font-semibold text-navy";
