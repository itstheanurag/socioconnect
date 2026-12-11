"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, CalendarDays, ChevronLeft, ChevronRight, Clock, Plus } from "lucide-react";
import { useDashboard } from "@/component/dashboard/context/dashboard-context";
import { PlatformIcon } from "@/component/dashboard/ui/platform-icon";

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

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

interface CalendarCell {
  date: Date;
  dayNum: number;
  inCurrentMonth: boolean;
  key: string;
}

function formatDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function CalendarView() {
  const { posts, openContextualPanel, navigateToCompose } = useDashboard();

  const today = useMemo(() => new Date(), []);
  const todayKey = useMemo(() => formatDateKey(today), [today]);

  // Default to the month of the first scheduled post if available, otherwise current month
  const initialDate = useMemo(() => {
    const firstScheduled = posts.find((p) => p.status === "scheduled" && p.scheduledFor);
    if (firstScheduled?.scheduledFor) {
      const parsed = new Date(firstScheduled.scheduledFor);
      if (!Number.isNaN(parsed.getTime())) return parsed;
    }
    return today;
  }, [posts, today]);

  const [currentYear, setCurrentYear] = useState(initialDate.getFullYear());
  const [currentMonthIndex, setCurrentMonthIndex] = useState(initialDate.getMonth());
  const [selectedDateKey, setSelectedDateKey] = useState(formatDateKey(initialDate));

  const scheduledPosts = useMemo(
    () => posts.filter((p) => p.status === "scheduled" && p.scheduledFor),
    [posts],
  );

  // Index scheduled posts by YYYY-MM-DD
  const postsByDay = useMemo(() => {
    const map = new Map<string, typeof scheduledPosts>();
    for (const post of scheduledPosts) {
      if (!post.scheduledFor) continue;
      const d = new Date(post.scheduledFor);
      if (Number.isNaN(d.getTime())) continue;
      const key = formatDateKey(d);
      const list = map.get(key) ?? [];
      list.push(post);
      map.set(key, list);
    }
    return map;
  }, [scheduledPosts]);

  // Build complete 35- or 42-cell calendar matrix (with leading & trailing days so every row is even)
  const calendarCells = useMemo<CalendarCell[]>(() => {
    const firstOfMonth = new Date(currentYear, currentMonthIndex, 1);
    const firstDayOfWeek = firstOfMonth.getDay();
    const daysInMonth = new Date(currentYear, currentMonthIndex + 1, 0).getDate();
    const totalCells = Math.ceil((firstDayOfWeek + daysInMonth) / 7) * 7;

    const cells: CalendarCell[] = [];
    for (let idx = 0; idx < totalCells; idx++) {
      const dayOffset = idx - firstDayOfWeek + 1;
      const cellDate = new Date(currentYear, currentMonthIndex, dayOffset);
      cells.push({
        date: cellDate,
        dayNum: cellDate.getDate(),
        inCurrentMonth: cellDate.getMonth() === currentMonthIndex,
        key: formatDateKey(cellDate),
      });
    }
    return cells;
  }, [currentYear, currentMonthIndex]);

  const monthScheduledCount = useMemo(() => {
    return scheduledPosts.filter((p) => {
      if (!p.scheduledFor) return false;
      const d = new Date(p.scheduledFor);
      return d.getFullYear() === currentYear && d.getMonth() === currentMonthIndex;
    }).length;
  }, [scheduledPosts, currentYear, currentMonthIndex]);

  const selectedDate = useMemo(() => {
    const [y, m, d] = selectedDateKey.split("-").map(Number);
    return new Date(y, (m || 1) - 1, d || 1);
  }, [selectedDateKey]);

  const selectedDayPosts = postsByDay.get(selectedDateKey) ?? [];

  const handlePrevMonth = () => {
    if (currentMonthIndex === 0) {
      setCurrentMonthIndex(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonthIndex((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonthIndex === 11) {
      setCurrentMonthIndex(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonthIndex((m) => m + 1);
    }
  };

  const handleJumpToday = () => {
    setCurrentYear(today.getFullYear());
    setCurrentMonthIndex(today.getMonth());
    setSelectedDateKey(todayKey);
  };

  const handleScheduleForDate = (date: Date) => {
    const isoLocal = `${formatDateKey(date)}T10:00`;
    navigateToCompose({ scheduledFor: isoLocal });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 pb-12">
      {/* Calendar Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#f0ece6]/[0.08]">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-neutral-100">
            Publishing Calendar
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Schedule and inspect dispatches across all connected channels.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleJumpToday}
            className="h-9 rounded-lg border border-[#f0ece6]/[0.1] bg-[var(--surface-card)] px-3 text-xs font-medium text-neutral-300 transition-colors hover:border-[#f0ece6]/[0.2] hover:bg-[var(--surface-elevated)] hover:text-neutral-100 cursor-pointer"
          >
            Today
          </button>

          {/* Month Switcher */}
          <div className="flex h-9 items-center gap-1 rounded-lg border border-[#f0ece6]/[0.1] bg-[var(--surface-card)] p-1">
            <button
              type="button"
              onClick={handlePrevMonth}
              aria-label="Previous month"
              className="flex h-7 w-7 items-center justify-center rounded-md text-neutral-400 hover:bg-[var(--surface-elevated)] hover:text-neutral-100 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-display font-semibold text-xs text-neutral-100 px-2 min-w-[124px] text-center signal-tabular">
              {MONTH_NAMES[currentMonthIndex]} {currentYear}
            </span>
            <button
              type="button"
              onClick={handleNextMonth}
              aria-label="Next month"
              className="flex h-7 w-7 items-center justify-center rounded-md text-neutral-400 hover:bg-[var(--surface-elevated)] hover:text-neutral-100 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleScheduleForDate(selectedDate)}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-red-600 px-4 text-xs font-semibold text-neutral-100 transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-red-500 active:scale-[0.97] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Schedule Post</span>
          </button>
        </div>
      </div>

      {/* Main Split: Calendar Grid + Selected Day Agenda */}
      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_320px] gap-5 items-start">
        {/* Month Grid Card */}
        <div className="signal-card rounded-xl overflow-hidden">
          {/* Weekday Headers */}
          <div className="grid grid-cols-7 border-b border-[#f0ece6]/[0.08] bg-[var(--surface-sunken)] text-center py-2.5 font-mono text-[10px] font-medium text-neutral-500 uppercase tracking-[0.14em]">
            {WEEKDAYS.map((day) => (
              <div key={day}>{day}</div>
            ))}
          </div>

          {/* Uniform 7-column Matrix */}
          <div className="grid grid-cols-7 bg-[#f0ece6]/[0.06] gap-px">
            {calendarCells.map((cell) => {
              const dayPosts = postsByDay.get(cell.key) ?? [];
              const isToday = cell.key === todayKey;
              const isSelected = cell.key === selectedDateKey;

              return (
                <div
                  key={cell.key}
                  onClick={() => {
                    setSelectedDateKey(cell.key);
                    if (!cell.inCurrentMonth) {
                      setCurrentYear(cell.date.getFullYear());
                      setCurrentMonthIndex(cell.date.getMonth());
                    }
                  }}
                  className={`group relative min-h-[108px] p-2.5 flex flex-col justify-between transition-colors cursor-pointer ${
                    !cell.inCurrentMonth
                      ? "bg-[var(--surface-sunken)]/70 text-neutral-600 hover:bg-[var(--surface-card)]/60"
                      : isSelected
                        ? "bg-[var(--surface-elevated)]"
                        : "bg-[var(--surface-card)] hover:bg-[var(--surface-elevated)]/55"
                  }`}
                >
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#f0ece6]/30"
                    />
                  )}

                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`signal-tabular font-mono text-[11px] font-medium ${
                        isToday
                          ? "flex h-6 w-6 items-center justify-center rounded-md bg-[#ede9e3] text-[#171615] font-bold"
                          : cell.inCurrentMonth
                            ? isSelected
                              ? "text-neutral-100 font-semibold"
                              : "text-neutral-400"
                            : "text-neutral-600"
                      }`}
                    >
                      {cell.dayNum}
                    </span>

                    <div className="flex items-center gap-1">
                      {dayPosts.length > 0 && (
                        <span className="font-mono text-[9px] text-neutral-400 signal-tabular">
                          {dayPosts.length}
                        </span>
                      )}
                      {cell.inCurrentMonth && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleScheduleForDate(cell.date);
                          }}
                          title={`Schedule post for ${MONTH_NAMES[cell.date.getMonth()]} ${cell.dayNum}`}
                          className="opacity-0 group-hover:opacity-100 flex h-5 w-5 items-center justify-center rounded border border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] text-neutral-400 hover:text-neutral-100 transition-opacity cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Scheduled Posts in Cell */}
                  <div className="space-y-1 mt-2 flex-1">
                    {dayPosts.slice(0, 2).map((post) => (
                      <button
                        key={post.id}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedDateKey(cell.key);
                          openContextualPanel("post_details", post);
                        }}
                        className="w-full text-left px-1.5 py-1 rounded-md bg-[var(--surface-sunken)] hover:bg-[#2c2926] border border-[#f0ece6]/[0.09] text-[10px] text-neutral-200 truncate transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        <span className="flex items-center gap-0.5 shrink-0 text-neutral-400">
                          {post.targetPlatforms.slice(0, 1).map((pid) => (
                            <PlatformIcon key={pid} platformId={pid} className="w-2.5 h-2.5" />
                          ))}
                        </span>
                        <span className="truncate font-medium">{post.title}</span>
                      </button>
                    ))}
                    {dayPosts.length > 2 && (
                      <div className="font-mono text-[9px] text-neutral-500 pl-1">
                        +{dayPosts.length - 2} more
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Day Agenda Sidebar Card */}
        <aside className="signal-card rounded-xl overflow-hidden flex flex-col">
          <div className="px-4 py-3.5 border-b border-[#f0ece6]/[0.08] flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">
                {selectedDateKey === todayKey ? "Today" : WEEKDAYS[selectedDate.getDay()]}
              </div>
              <h2 className="font-display text-sm font-semibold text-neutral-100 truncate">
                {MONTH_NAMES[selectedDate.getMonth()]} {selectedDate.getDate()},{" "}
                {selectedDate.getFullYear()}
              </h2>
            </div>

            <span className="rounded-md border border-[#f0ece6]/[0.09] bg-[var(--surface-sunken)] px-2 py-0.5 font-mono text-[10px] text-neutral-400 signal-tabular shrink-0">
              {selectedDayPosts.length} {selectedDayPosts.length === 1 ? "post" : "posts"}
            </span>
          </div>

          <div className="flex-1">
            {selectedDayPosts.length > 0 ? (
              <div className="divide-y divide-[#f0ece6]/[0.07]">
                {selectedDayPosts.map((post) => (
                  <button
                    key={post.id}
                    type="button"
                    onClick={() => openContextualPanel("post_details", post)}
                    className="group w-full text-left p-4 space-y-2 transition-colors hover:bg-[var(--surface-elevated)]/55 cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-neutral-400 signal-tabular">
                        <Clock className="w-3 h-3 text-neutral-500" />
                        {post.scheduledFor
                          ? new Date(post.scheduledFor).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })
                          : "10:00"}
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-neutral-500 group-hover:text-neutral-100 transition-colors" />
                    </div>

                    <div className="text-xs font-semibold text-neutral-100 line-clamp-2">
                      {post.title}
                    </div>

                    <p className="text-[11px] text-neutral-400 line-clamp-2 leading-relaxed">
                      {post.baseContent}
                    </p>

                    <div className="flex items-center gap-1 pt-1">
                      {post.targetPlatforms.map((pid) => (
                        <span
                          key={pid}
                          title={pid}
                          className="p-1 rounded border border-[#f0ece6]/[0.09] bg-[var(--surface-sunken)] text-neutral-400"
                        >
                          <PlatformIcon platformId={pid} className="w-3 h-3" />
                        </span>
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="p-6 text-center space-y-3">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg border border-[#f0ece6]/[0.08] bg-[var(--surface-sunken)] text-neutral-500">
                  <CalendarDays className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-medium text-neutral-200">No posts scheduled</p>
                  <p className="text-[11px] text-neutral-500">
                    Queue a dispatch for {MONTH_NAMES[selectedDate.getMonth()]}{" "}
                    {selectedDate.getDate()}.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleScheduleForDate(selectedDate)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] px-3 py-1.5 text-xs font-medium text-neutral-200 transition-colors hover:border-[#f0ece6]/[0.24] hover:bg-[var(--surface-elevated)] hover:text-neutral-100 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Schedule for this day
                </button>
              </div>
            )}
          </div>

          <div className="px-4 py-3 border-t border-[#f0ece6]/[0.08] bg-[var(--surface-sunken)]/55 flex items-center justify-between font-mono text-[10px] text-neutral-500">
            <span>{MONTH_NAMES[currentMonthIndex]} total</span>
            <span className="signal-tabular font-medium text-neutral-300">
              {monthScheduledCount} {monthScheduledCount === 1 ? "dispatch" : "dispatches"}
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}
