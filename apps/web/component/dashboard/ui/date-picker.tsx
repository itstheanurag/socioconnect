"use client";

import React, { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { createPortal } from "react-dom";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

interface DatePickerProps {
  /** YYYY-MM-DD */
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

interface PopoverCoords {
  top: number;
  left: number;
  openUpward: boolean;
}

function toDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function DatePicker({ value, onChange, className = "" }: DatePickerProps) {
  const parsedValue = useMemo(() => {
    const [y, m, d] = value.split("-").map(Number);
    if (!y || !m || !d) return new Date();
    return new Date(y, m - 1, d);
  }, [value]);

  const [isOpen, setIsOpen] = useState(false);
  const [viewYear, setViewYear] = useState(parsedValue.getFullYear());
  const [viewMonth, setViewMonth] = useState(parsedValue.getMonth());
  const [coords, setCoords] = useState<PopoverCoords | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const todayKey = useMemo(() => toDateKey(new Date()), []);

  useEffect(() => {
    setViewYear(parsedValue.getFullYear());
    setViewMonth(parsedValue.getMonth());
  }, [parsedValue]);

  const updateCoords = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const popoverWidth = 264;
    const popoverHeight = 296;
    const spaceBelow = window.innerHeight - rect.bottom;
    const openUpward = spaceBelow < popoverHeight + 12 && rect.top > popoverHeight + 12;
    const clampedLeft = Math.min(
      Math.max(12, rect.left),
      window.innerWidth - popoverWidth - 12,
    );

    setCoords({
      top: openUpward ? rect.top - 6 : rect.bottom + 6,
      left: clampedLeft,
      openUpward,
    });
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    updateCoords();
    const onScrollResize = () => updateCoords();
    window.addEventListener("resize", onScrollResize);
    window.addEventListener("scroll", onScrollResize, true);
    return () => {
      window.removeEventListener("resize", onScrollResize);
      window.removeEventListener("scroll", onScrollResize, true);
    };
  }, [isOpen, updateCoords]);

  useEffect(() => {
    if (!isOpen) return;
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        containerRef.current &&
        !containerRef.current.contains(target) &&
        (!menuRef.current || !menuRef.current.contains(target))
      ) {
        setIsOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen]);

  const cells = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const total = Math.ceil((firstDay + daysInMonth) / 7) * 7;
    return Array.from({ length: total }, (_, idx) => {
      const d = new Date(viewYear, viewMonth, idx - firstDay + 1);
      return {
        date: d,
        key: toDateKey(d),
        dayNum: d.getDate(),
        inMonth: d.getMonth() === viewMonth,
      };
    });
  }, [viewYear, viewMonth]);

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const displayLabel = `${SHORT_MONTHS[parsedValue.getMonth()]} ${parsedValue.getDate()}, ${parsedValue.getFullYear()}`;

  const popover = (
    <AnimatePresence>
      {isOpen && coords && (
        <motion.div
          ref={menuRef}
          initial={{ opacity: 0, y: coords.openUpward ? 4 : -4, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: coords.openUpward ? 4 : -4, scale: 0.98 }}
          transition={{ duration: 0.14, ease: [0.23, 1, 0.32, 1] }}
          style={{
            position: "fixed",
            top: coords.top,
            left: coords.left,
            width: 264,
            transform: coords.openUpward ? "translateY(-100%)" : undefined,
          }}
          className="z-[100] rounded-xl border border-[#f0ece6]/[0.16] bg-[#1d1c1a]/98 backdrop-blur-xl shadow-2xl p-3 text-[#ede9e3]"
        >
          {/* Month Header */}
          <div className="flex items-center justify-between mb-2.5">
            <button
              type="button"
              onClick={handlePrevMonth}
              aria-label="Previous month"
              className="flex h-7 w-7 items-center justify-center rounded-md text-[#a8a198] hover:bg-[#242220] hover:text-[#ede9e3] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <span className="font-display text-xs font-semibold tracking-tight text-[#ede9e3] signal-tabular">
              {MONTH_NAMES[viewMonth]} {viewYear}
            </span>
            <button
              type="button"
              onClick={handleNextMonth}
              aria-label="Next month"
              className="flex h-7 w-7 items-center justify-center rounded-md text-[#a8a198] hover:bg-[#242220] hover:text-[#ede9e3] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Weekday Labels */}
          <div className="grid grid-cols-7 mb-1 text-center font-mono text-[10px] text-[#857e76]">
            {WEEKDAYS.map((day) => (
              <div key={day} className="py-1">
                {day}
              </div>
            ))}
          </div>

          {/* Day Cells */}
          <div className="grid grid-cols-7 gap-0.5">
            {cells.map((cell) => {
              const isSelected = cell.key === value;
              const isToday = cell.key === todayKey;

              return (
                <button
                  key={cell.key}
                  type="button"
                  onClick={() => {
                    onChange(cell.key);
                    setIsOpen(false);
                  }}
                  className={`flex h-8 w-full items-center justify-center rounded-md font-mono text-[11px] signal-tabular transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#ede9e3] text-[#171615] font-semibold"
                      : isToday
                        ? "border border-[#f0ece6]/[0.24] bg-[#242220] text-[#ede9e3] font-medium"
                        : cell.inMonth
                          ? "text-[#d1cbc3] hover:bg-[#242220] hover:text-[#ede9e3]"
                          : "text-[#5c5650] hover:bg-[#242220]/50 hover:text-[#a8a198]"
                  }`}
                >
                  {cell.dayNum}
                </button>
              );
            })}
          </div>

          {/* Footer */}
          <div className="mt-2.5 pt-2 border-t border-[#f0ece6]/[0.08] flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                const now = new Date();
                setViewYear(now.getFullYear());
                setViewMonth(now.getMonth());
                onChange(toDateKey(now));
                setIsOpen(false);
              }}
              className="rounded-md px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#a8a198] hover:bg-[#242220] hover:text-[#ede9e3] transition-colors cursor-pointer"
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-md px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#857e76] hover:text-[#ede9e3] transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex w-full items-center justify-between gap-2 rounded-lg border border-[#f0ece6]/[0.1] bg-[var(--surface-sunken)] px-2.5 py-2 text-xs font-medium text-neutral-200 transition-colors hover:border-[#f0ece6]/[0.2] hover:text-neutral-100 cursor-pointer ${
          isOpen ? "border-[#f0ece6]/[0.28] bg-[var(--surface-elevated)]" : ""
        }`}
      >
        <span className="truncate signal-tabular">{displayLabel}</span>
        <Calendar className="h-3.5 w-3.5 shrink-0 text-neutral-500" />
      </button>

      {typeof document !== "undefined" ? createPortal(popover, document.body) : null}
    </div>
  );
}
