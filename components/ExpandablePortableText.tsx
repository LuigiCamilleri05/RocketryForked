"use client";
import React, { useState } from "react";
import { PortableText } from "@portabletext/react";
import { useEffect } from "react";

type Props = {
  value: any;
  collapsedHeight?: string;
  readMoreLabel?: string;
  readLessLabel?: string;
  teaser?: string | React.ReactNode;
};

export default function ExpandablePortableText({
  value,
  collapsedHeight = "6rem",
  readMoreLabel = "Read more",
  readLessLabel = "Read less",
  teaser,
}: Props) {
  const [open, setOpen] = useState(false);
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [measuredHeight, setMeasuredHeight] = useState<string | null>(null);

  // measure the first paragraph's full height (including margins)
  useEffect(() => {
    const measure = () => {
      const el = containerRef.current;
      if (!el) return setMeasuredHeight(null);
      const p = el.querySelector("p");
      if (!p) return setMeasuredHeight(null);
      const style = window.getComputedStyle(p);
      const height = p.getBoundingClientRect().height;
      const marginTop = parseFloat(style.marginTop || "0");
      const marginBottom = parseFloat(style.marginBottom || "0");
      const total = Math.ceil(height + marginTop + marginBottom);
      setMeasuredHeight(`${total}px`);
    };

    // measure after paint
    measure();
    // re-measure on resize
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [value]);

  return (
    <div>
      <div
        ref={containerRef}
        className="overflow-hidden transition-max-h duration-200"
        style={{ maxHeight: open ? "2000px" : (measuredHeight || collapsedHeight) }}
        aria-expanded={open}
      >
        <PortableText
          value={value}
          components={{
            block: {
              normal: ({ children }: any) => <p className="mt-4">{children}</p>,
            },
          }}
        />
      </div>

      <div className="mt-3 md:hidden text-center">
        {teaser && <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">{teaser}</div>}
        <button
          type="button"
          onClick={() => setOpen((s) => !s)}
          className="inline-block text-sm font-medium text-blue-600 hover:underline"
          aria-controls="expandable-content"
          aria-expanded={open}
        >
          {open ? readLessLabel : readMoreLabel}
        </button>
      </div>
    </div>
  );
}
