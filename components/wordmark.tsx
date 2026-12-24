import { BrandMark } from "@/components/brand-mark";

export function Wordmark() {
  return (
    <a aria-label="TermChime, back to top" className="wordmark" href="#top">
      <BrandMark />
      <span>TermChime</span>
    </a>
  );
}
